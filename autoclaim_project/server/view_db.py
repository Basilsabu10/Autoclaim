"""Script to view database contents"""
from app.db.database import SessionLocal
from app.db import models

db = SessionLocal()

print('=== USERS ===')
users = db.query(models.User).all()
for u in users:
    print(f'  ID: {u.id} | Email: {u.email} | Role: {u.role}')

print('\n=== CLAIMS ===')
claims = db.query(models.Claim).all()
for c in claims:
    print(f'  ID: {c.id} | User: {c.user_id} | Status: {c.status} | Plate: {c.vehicle_number_plate} | Rec: {c.ai_recommendation}')

print('\n=== FORENSIC ANALYSES ===')
forensics = db.query(models.ForensicAnalysis).all()
for f in forensics:
    print(f'  ID: {f.id} | Claim: {f.claim_id} | Plate: {f.ocr_plate_text} | Severity: {f.ai_severity}')

print('\n=== POLICY PLANS ===')
plans = db.query(models.PolicyPlan).all()
for p in plans:
    print(f'  ID: {p.id} | Name: {p.name} | Coverage: ${p.coverage_amount} | Monthly: ${p.premium_monthly}')

print('\n=== POLICIES ===')
policies = db.query(models.Policy).all()
for p in policies:
    print(f'  ID: {p.id} | User: {p.user_id} | Plan: {p.plan_id} | Status: {p.status}')

db.close()
print('\n=== DONE ===')
