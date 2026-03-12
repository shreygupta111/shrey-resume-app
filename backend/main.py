from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
import sqlite3
import json
import os
import re
from datetime import datetime
from typing import Optional
import PyPDF2
import io

app = FastAPI(title="Shrey Resume API", version="2.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

DB_PATH = "resume.db"

def get_db():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    conn = get_db()
    c = conn.cursor()
    
    # Check if we need to migrate from old schema
    c.execute("SELECT name FROM sqlite_master WHERE type='table' AND name='resume_data'")
    old_table_exists = c.fetchone() is not None
    
    if old_table_exists:
        # Check if old schema (without profile_id)
        c.execute("PRAGMA table_info(resume_data)")
        columns = [col[1] for col in c.fetchall()]
        if 'profile_id' not in columns:
            # Migrate old data
            print("Migrating database to new schema...")
            
            # Rename old tables
            c.execute("ALTER TABLE resume_data RENAME TO resume_data_old")
            c.execute("ALTER TABLE visitor_interactions RENAME TO visitor_interactions_old")
            
            # Create new schema
            create_new_schema(c)
            
            # Migrate data
            migrate_old_data(c, conn)
            
            # Drop old tables
            c.execute("DROP TABLE resume_data_old")
            c.execute("DROP TABLE visitor_interactions_old")
            
            conn.commit()
            print("Migration completed!")
        else:
            # Already new schema, just ensure profiles table exists
            c.execute("""
                CREATE TABLE IF NOT EXISTS profiles (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    name TEXT NOT NULL,
                    email TEXT,
                    created_at TEXT NOT NULL,
                    is_default INTEGER DEFAULT 0
                )
            """)
            conn.commit()
    else:
        # Fresh install
        create_new_schema(c)
        conn.commit()
        seed_resume_data()
    
    conn.close()

def create_new_schema(c):
    # Profiles table - stores multiple resume profiles
    c.execute("""
        CREATE TABLE IF NOT EXISTS profiles (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT,
            created_at TEXT NOT NULL,
            is_default INTEGER DEFAULT 0
        )
    """)
    
    # Resume data linked to profiles
    c.execute("""
        CREATE TABLE IF NOT EXISTS resume_data (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            profile_id INTEGER NOT NULL,
            section TEXT NOT NULL,
            data TEXT NOT NULL,
            updated_at TEXT NOT NULL,
            FOREIGN KEY (profile_id) REFERENCES profiles (id)
        )
    """)
    
    c.execute("""
        CREATE TABLE IF NOT EXISTS visitor_interactions (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            profile_id INTEGER,
            section_viewed TEXT,
            timestamp TEXT NOT NULL,
            FOREIGN KEY (profile_id) REFERENCES profiles (id)
        )
    """)

def migrate_old_data(c, conn):
    # Create default profile from old data
    now = datetime.now().isoformat()
    
    # Try to get name from old profile data
    c.execute("SELECT data FROM resume_data_old WHERE section = 'profile' LIMIT 1")
    row = c.fetchone()
    name = "Shrey Gupta"
    email = "shreygupta111@gmail.com"
    
    if row:
        try:
            profile_data = json.loads(row[0])
            name = profile_data.get('name', name)
            email = profile_data.get('email', email)
        except:
            pass
    
    c.execute(
        "INSERT INTO profiles (name, email, created_at, is_default) VALUES (?, ?, ?, ?)",
        (name, email, now, 1)
    )
    profile_id = c.lastrowid
    
    # Migrate all resume data
    c.execute("SELECT section, data, updated_at FROM resume_data_old")
    for row in c.fetchall():
        c.execute(
            "INSERT INTO resume_data (profile_id, section, data, updated_at) VALUES (?, ?, ?, ?)",
            (profile_id, row[0], row[1], row[2])
        )
    
    # Migrate interactions
    c.execute("SELECT section_viewed, timestamp FROM visitor_interactions_old")
    for row in c.fetchall():
        c.execute(
            "INSERT INTO visitor_interactions (profile_id, section_viewed, timestamp) VALUES (?, ?, ?)",
            (profile_id, row[0], row[1])
        )
    
    conn.commit()

def seed_resume_data():
    conn = get_db()
    c = conn.cursor()
    
    # Check if we already have profiles
    c.execute("SELECT COUNT(*) FROM profiles")
    if c.fetchone()[0] > 0:
        conn.close()
        return

    # Create default profile for Shrey
    now = datetime.now().isoformat()
    c.execute(
        "INSERT INTO profiles (name, email, created_at, is_default) VALUES (?, ?, ?, ?)",
        ("Shrey Gupta", "shreygupta111@gmail.com", now, 1)
    )
    profile_id = c.lastrowid

    resume = {
        "profile": {
            "name": "Shrey Gupta",
            "title": "Senior Technical Consultant",
            "location": "Toronto, Canada",
            "email": "shreygupta111@gmail.com",
            "linkedin": "www.linkedin.com/in/shreygupta111",
            "phone": "(647) 612-1862",
            "summary": "Senior Technical Consultant with over 6 years of experience at IBM Consulting, specializing in Automation (RPA), AI (LLM, Agentic, Models), Data Analysis, Architecture, and Business Process Automation. Proficient in Python, SQL, PowerBI, Power Apps and Azure Data Platform, with a strong background in ML, AI, and RPA.",
            "years_experience": 6,
            "company": "IBM Consulting"
        },
        "experience": [
            {
                "id": 1,
                "company": "IBM Canada",
                "role": "Senior Technical Consultant",
                "period": "September 2021 – Present",
                "location": "Toronto",
                "level": "senior",
                "positions": [
                    {
                        "title": "Technical Lead",
                        "client": "Government of Canada",
                        "period": "Sep 2024 – Present",
                        "highlights": [
                            "Led end-to-end solution development, from initial client proposal to final deployment",
                            "Developed technical solutions and deployed in production",
                            "Worked on Python, Blue Prism RPA, cloud architectures, MySQL and Agentic AI",
                            "Mentored new team members to accelerate their journey",
                            "Helped team with RFPs as SME in AI and Automation"
                        ],
                        "tech": ["Python", "Blue Prism", "Agentic AI", "MySQL", "Cloud"]
                    },
                    {
                        "title": "Senior Technical Analyst",
                        "client": "Major Canadian Bank",
                        "period": "Oct 2023 – Aug 2024",
                        "highlights": [
                            "Led end-to-end solution development, from initial client proposal to final deployment",
                            "Gathered requirements and collaborated with Executive Architect to design solutions",
                            "Developed SQL-based data models, queries, and procedures",
                            "Created and documented automation solutions including RPA bots",
                            "Delivered client demos showcasing implemented solutions"
                        ],
                        "tech": ["SQL", "RPA", "Architecture", "Data Models"]
                    },
                    {
                        "title": "PoC Lead and Solution Architect",
                        "client": "Major Canadian Bank",
                        "period": "May 2024 – Aug 2024",
                        "highlights": [
                            "Developed and integrated IBM watsonx Orchestrate for automating CSV data ingestion",
                            "Led development of Python application and PostgreSQL database",
                            "Defined and validated use cases for accurate data processing",
                            "Created project roadmap with key milestones and deliverables"
                        ],
                        "tech": ["IBM watsonx", "Python", "PostgreSQL", "NLP"]
                    },
                    {
                        "title": "Senior Developer",
                        "client": "Major USA Bank",
                        "period": "Apr 2022 – Oct 2023",
                        "highlights": [
                            "Led migration of Java-based Data Streaming Platform to LinuxOne",
                            "Enhanced system security with Access Control Lists",
                            "Developed and optimized Kafka applications for data ingestion",
                            "Designed ETL pipelines adhering to BIAN standards"
                        ],
                        "tech": ["Java", "Kafka", "LinuxOne", "OpenShift", "ETL"]
                    }
                ]
            },
            {
                "id": 2,
                "company": "IBM Canada",
                "role": "Developer",
                "period": "September 2019 – September 2021",
                "location": "Toronto",
                "level": "mid",
                "positions": [
                    {
                        "title": "RPA Developer Lead",
                        "client": "Major Canadian Manufacturer",
                        "period": "Jun 2020 – Apr 2021",
                        "highlights": [
                            "Led creation of RPA digital workers using UiPath for invoice automation",
                            "Automated journal entry tasks across multiple ERPs and legacy systems",
                            "Conducted requirement gathering and developed Process Definition Documents"
                        ],
                        "tech": ["UiPath", "RPA", "ERP", "Process Automation"]
                    },
                    {
                        "title": "Associate Process Consultant",
                        "client": "Major Canadian Airlines",
                        "period": "Dec 2019 – Jun 2020",
                        "highlights": [
                            "Identified and prioritized Back Office processes for automation",
                            "Delivered end-to-end RPA solutions with UiPath",
                            "Served as Scrum Master and developed 5 robotic processes"
                        ],
                        "tech": ["UiPath", "Scrum", "RPA", "Process Analysis"]
                    }
                ]
            }
        ],
        "skills": {
            "ai_ml": ["LLM", "Agentic AI", "IBM watsonx", "TensorFlow", "Supervised Learning", "PyTorch"],
            "rpa": ["UiPath", "Blue Prism", "Automation Anywhere", "IBM watsonx Orchestrate"],
            "programming": ["Python", "Java", "JavaScript", "SQL", "C/C++", "Ruby", "BASH", "React JS", "HTML/CSS"],
            "data": ["PowerBI", "SQL Server", "PostgreSQL", "MongoDB", "MySQL", "Databricks"],
            "cloud": ["AWS", "Azure", "IBM Cloud", "OpenShift", "LinuxOne"],
            "other": ["Kafka", "ETL", "API Development", "React JS", "Architecture", "SAP Signavio"]
        },
        "certifications": [
            "IBM Watson Orchestrate L3 Sales Certified",
            "Advanced RPA Professional – Automation Anywhere",
            "SAP Certified Associate – Process Data Analyst",
            "AWS Cloud Practitioner",
            "AWS Solution Architect (In Progress)",
            "Microsoft Applied Skills: Copilot Studio (In Progress)"
        ],
        "education": [
            {
                "degree": "Master of Applied Computing",
                "institution": "University of Windsor, Canada",
                "period": "Jan 2018 – Apr 2019",
                "grade": "92%",
                "distinction": True
            },
            {
                "degree": "Bachelor of Technology, Software Engineering",
                "institution": "Delhi Technological University, India",
                "period": "Aug 2012 – May 2016",
                "grade": "Distinction",
                "distinction": True
            }
        ],
        "stats": {
            "years_experience": 6,
            "clients_served": 8,
            "certifications": 6,
            "technologies": 30,
            "sectors": ["Banking", "Government", "Airlines", "Manufacturing", "Oil & Gas"]
        }
    }

    for section, data in resume.items():
        c.execute(
            "INSERT INTO resume_data (profile_id, section, data, updated_at) VALUES (?, ?, ?, ?)",
            (profile_id, section, json.dumps(data), now)
        )
    conn.commit()
    conn.close()

init_db()

@app.get("/")
def root():
    return {"message": "Shrey Resume API - Multi-Profile", "status": "running", "version": "2.0.0"}

# Get all profiles
@app.get("/api/profiles")
def get_profiles():
    conn = get_db()
    c = conn.cursor()
    c.execute("SELECT id, name, email, created_at, is_default FROM profiles ORDER BY is_default DESC, created_at DESC")
    rows = c.fetchall()
    conn.close()
    return {"profiles": [dict(r) for r in rows]}

# Get default profile ID
@app.get("/api/profiles/default")
def get_default_profile():
    conn = get_db()
    c = conn.cursor()
    c.execute("SELECT id FROM profiles WHERE is_default = 1 LIMIT 1")
    row = c.fetchone()
    if not row:
        c.execute("SELECT id FROM profiles ORDER BY created_at ASC LIMIT 1")
        row = c.fetchone()
    conn.close()
    if not row:
        raise HTTPException(status_code=404, detail="No profiles found")
    return {"profile_id": row["id"]}

# Get full resume for a profile
@app.get("/api/resume")
def get_full_resume(profile_id: Optional[int] = None):
    conn = get_db()
    c = conn.cursor()
    
    # If no profile_id, get default
    if profile_id is None:
        c.execute("SELECT id FROM profiles WHERE is_default = 1 LIMIT 1")
        row = c.fetchone()
        if not row:
            c.execute("SELECT id FROM profiles ORDER BY created_at ASC LIMIT 1")
            row = c.fetchone()
        if not row:
            conn.close()
            raise HTTPException(status_code=404, detail="No profiles found")
        profile_id = row["id"]
    
    c.execute("SELECT section, data FROM resume_data WHERE profile_id = ?", (profile_id,))
    rows = c.fetchall()
    conn.close()
    
    if not rows:
        raise HTTPException(status_code=404, detail=f"No data found for profile {profile_id}")
    
    result = {}
    for row in rows:
        result[row["section"]] = json.loads(row["data"])
    return result

# Get specific section for a profile
@app.get("/api/resume/{section}")
def get_section(section: str, profile_id: Optional[int] = None):
    conn = get_db()
    c = conn.cursor()
    
    # If no profile_id, get default
    if profile_id is None:
        c.execute("SELECT id FROM profiles WHERE is_default = 1 LIMIT 1")
        row = c.fetchone()
        if not row:
            c.execute("SELECT id FROM profiles ORDER BY created_at ASC LIMIT 1")
            row = c.fetchone()
        if not row:
            conn.close()
            raise HTTPException(status_code=404, detail="No profiles found")
        profile_id = row["id"]
    
    c.execute("SELECT data FROM resume_data WHERE profile_id = ? AND section = ?", (profile_id, section))
    row = c.fetchone()
    conn.close()
    if not row:
        raise HTTPException(status_code=404, detail=f"Section '{section}' not found for profile {profile_id}")
    return json.loads(row["data"])

# Upload resume and create new profile
@app.post("/api/upload-resume")
async def upload_resume(file: UploadFile = File(...), name: Optional[str] = None, email: Optional[str] = None):
    if not file.filename.endswith(".pdf"):
        raise HTTPException(status_code=400, detail="Only PDF files accepted")
    
    contents = await file.read()
    try:
        pdf_reader = PyPDF2.PdfReader(io.BytesIO(contents))
        text = ""
        for page in pdf_reader.pages:
            text += page.extract_text() + "\n"
        
        # Extract name and email from text if not provided
        if not name:
            # Try to extract name from first line
            lines = text.strip().split('\n')
            if lines:
                name = lines[0].strip()[:100]  # First line, max 100 chars
        
        if not email:
            # Try to extract email using regex
            email_match = re.search(r'\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b', text)
            if email_match:
                email = email_match.group(0)
        
        # Create new profile
        conn = get_db()
        c = conn.cursor()
        now = datetime.now().isoformat()
        
        c.execute(
            "INSERT INTO profiles (name, email, created_at, is_default) VALUES (?, ?, ?, ?)",
            (name or "Unknown", email, now, 0)
        )
        profile_id = c.lastrowid
        
        # Store complete resume data with placeholder sections
        profile_data = {
            "name": name or "Unknown",
            "email": email or "",
            "title": "Professional",
            "location": "",
            "phone": "",
            "linkedin": "",
            "summary": text[:500],  # First 500 chars as summary
            "years_experience": 0,
            "company": ""
        }
        
        c.execute(
            "INSERT INTO resume_data (profile_id, section, data, updated_at) VALUES (?, ?, ?, ?)",
            (profile_id, "profile", json.dumps(profile_data), now)
        )
        
        # Add empty experience section
        c.execute(
            "INSERT INTO resume_data (profile_id, section, data, updated_at) VALUES (?, ?, ?, ?)",
            (profile_id, "experience", json.dumps([]), now)
        )
        
        # Add empty skills section
        skills_data = {
            "ai_ml": [],
            "rpa": [],
            "programming": [],
            "data": [],
            "cloud": [],
            "other": []
        }
        c.execute(
            "INSERT INTO resume_data (profile_id, section, data, updated_at) VALUES (?, ?, ?, ?)",
            (profile_id, "skills", json.dumps(skills_data), now)
        )
        
        # Add empty certifications
        c.execute(
            "INSERT INTO resume_data (profile_id, section, data, updated_at) VALUES (?, ?, ?, ?)",
            (profile_id, "certifications", json.dumps([]), now)
        )
        
        # Add empty education
        c.execute(
            "INSERT INTO resume_data (profile_id, section, data, updated_at) VALUES (?, ?, ?, ?)",
            (profile_id, "education", json.dumps([]), now)
        )
        
        # Add empty stats
        stats_data = {
            "years_experience": 0,
            "clients_served": 0,
            "certifications": 0,
            "technologies": 0,
            "sectors": []
        }
        c.execute(
            "INSERT INTO resume_data (profile_id, section, data, updated_at) VALUES (?, ?, ?, ?)",
            (profile_id, "stats", json.dumps(stats_data), now)
        )
        
        # Store raw text for future parsing
        c.execute(
            "INSERT INTO resume_data (profile_id, section, data, updated_at) VALUES (?, ?, ?, ?)",
            (profile_id, "raw_text", json.dumps({"text": text}), now)
        )
        
        conn.commit()
        conn.close()
        
        return {
            "message": "Resume uploaded and profile created successfully",
            "profile_id": profile_id,
            "name": name or "Unknown",
            "email": email or "",
            "pages": len(pdf_reader.pages),
            "text_preview": text[:500],
            "filename": file.filename
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error parsing PDF: {str(e)}")

# Track interaction
@app.post("/api/track")
def track_interaction(payload: dict):
    conn = get_db()
    c = conn.cursor()
    profile_id = payload.get("profile_id")
    section = payload.get("section", "unknown")
    c.execute(
        "INSERT INTO visitor_interactions (profile_id, section_viewed, timestamp) VALUES (?, ?, ?)",
        (profile_id, section, datetime.now().isoformat())
    )
    conn.commit()
    conn.close()
    return {"tracked": True}

# Get analytics
@app.get("/api/analytics")
def get_analytics(profile_id: Optional[int] = None):
    conn = get_db()
    c = conn.cursor()
    
    if profile_id:
        c.execute("""
            SELECT section_viewed, COUNT(*) as views
            FROM visitor_interactions
            WHERE profile_id = ?
            GROUP BY section_viewed
            ORDER BY views DESC
        """, (profile_id,))
    else:
        c.execute("""
            SELECT section_viewed, COUNT(*) as views
            FROM visitor_interactions
            GROUP BY section_viewed
            ORDER BY views DESC
        """)
    
    rows = c.fetchall()
    conn.close()
    return {"section_views": [dict(r) for r in rows]}

# Delete profile
@app.delete("/api/profiles/{profile_id}")
def delete_profile(profile_id: int):
    conn = get_db()
    c = conn.cursor()
    
    # Check if profile exists
    c.execute("SELECT id, is_default FROM profiles WHERE id = ?", (profile_id,))
    profile = c.fetchone()
    if not profile:
        conn.close()
        raise HTTPException(status_code=404, detail="Profile not found")
    
    # Don't allow deleting default profile if it's the only one
    if profile["is_default"]:
        c.execute("SELECT COUNT(*) as count FROM profiles")
        count = c.fetchone()["count"]
        if count == 1:
            conn.close()
            raise HTTPException(status_code=400, detail="Cannot delete the only profile")
    
    # Delete profile and related data
    c.execute("DELETE FROM resume_data WHERE profile_id = ?", (profile_id,))
    c.execute("DELETE FROM visitor_interactions WHERE profile_id = ?", (profile_id,))
    c.execute("DELETE FROM profiles WHERE id = ?", (profile_id,))
    
    conn.commit()
    conn.close()
    return {"message": "Profile deleted successfully"}

# Made with Bob
