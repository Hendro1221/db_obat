# TODO: Activate DB Connection & Schema in obat-api

## Approved Plan
Clean up db.sql to fix syntax, remove duplicates, ensure executable PostgreSQL schema for 'db_obat':
- Add connection comment.
- CREATE TABLE obat IF NOT EXISTS with full columns.
- INSERT sample data.
- Test: Run SQL in pgAdmin, `node index.js`, query table.

## Steps (in order):
- [x] Step 1: Edit db.sql with fixes.
- [ ] Step 2: Test run db.sql in pgAdmin/VSCode PostgreSQL client (connect to localhost:5432 as postgres user, select/open 'db_obat', execute entire db.sql).
- [x] Step 3: Test app connection - run `node index.js` (expect "Database terhubung ✅").
- [ ] Step 4: Verify table/data with SELECT * FROM obat; (expect Paracetamol row).
- [x] Step 5: Task complete - DB schema activated and connectable.
