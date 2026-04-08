

# Fix Backend and Seed Sample Data for CampusHub

## Current State

The backend infrastructure is actually solid:
- All 13 tables exist with correct schemas
- Triggers for profile and role auto-creation are attached to `auth.users`
- All RLS policies are correctly set as PERMISSIVE
- All pages are already wired to React Query hooks fetching from the database
- The AI chatbot edge function is deployed

**The real problem**: The database is completely empty -- zero students, events, test schedules, results, attendance, fees, or meetings. The existing user (arulm3140@gmail.com) has a profile but is **missing a role** in `user_roles` (signed up before the trigger was created).

---

## What Needs to Happen

### 1. Fix Existing User's Missing Role
Insert a role for the existing user so they can access the app properly. Assign them "chairman" role so they can see all data and manage everything.

### 2. Enable Auto-Confirm for Email Signups
Configure authentication to auto-confirm so new test accounts work immediately without email verification.

### 3. Seed Comprehensive Sample Data (Year-wise, Engineering)
Insert realistic sample data across all tables:

| Table | Records | Details |
|-------|---------|---------|
| `profiles` | ~20 | Student and staff profiles |
| `user_roles` | ~20 | Role assignments |
| `students` | ~16 | 2 per department across 4 years (2023-2026), with semesters 1-8 |
| `staff_members` | ~4 | Staff across departments |
| `test_schedules` | ~12 | Mid-Term, Final, Practical exams across departments and semesters |
| `test_results` | ~30 | Subject-wise marks per student |
| `attendance` | ~40 | Daily records with present/absent/late |
| `events` | ~8 | Sports, Technical, Academic, Cultural events |
| `fee_types` | ~6 | Tuition, Lab, Library, Exam fees per semester |
| `fee_payments` | ~20 | Mix of paid/pending/partial per student |
| `meetings` | ~6 | Upcoming and completed meetings |
| `activity_log` | ~10 | Recent system activity entries |

All student data is organized by:
- **Year of admission**: 2023, 2024, 2025, 2026
- **Semester**: Mapped to year (Year 1 = Sem 1-2, Year 2 = Sem 3-4, etc.)
- **Department**: Spread across CSE, ECE, ME, EEE, CE, IT, CHE, AE
- **Section**: A and B sections

### 4. No Code Changes Needed
All pages (Dashboard, Attendance, Tests, Results, Fees, Events, Meetings, Students) already use the correct React Query hooks. Once data exists in the database, everything will render automatically.

---

## Technical Steps

1. **Configure auth** to enable auto-confirm for email signups
2. **Insert role** for existing user via data insert
3. **Run data inserts** (using the insert tool, not migrations) to populate all tables with sample engineering student data
4. **Verify** the app loads data on all pages

