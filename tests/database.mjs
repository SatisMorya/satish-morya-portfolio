import { PGlite } from "@electric-sql/pglite";
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
const pg = new PGlite();
const sql = (s) => pg.exec(s);
await sql(`create role anon;create role authenticated;create schema auth;create table auth.users(id uuid primary key);
create function auth.uid() returns uuid language sql as $$select current_setting('app.uid',true)::uuid$$;
create schema storage;create table storage.objects(bucket_id text,name text);create table storage.buckets(id text,name text,public boolean,file_size_limit integer,allowed_mime_types text[]);`);
for (const f of ["001_portfolio", "002_seed"])
  await sql(readFileSync("supabase/migrations/" + f + ".sql", "utf8"));
const count = async (table) =>
  (await pg.query("select count(*)::int as n from " + table)).rows[0].n;
const id = "deadcafe-1111-4444-8888-111111111111";
await sql(
  `insert into auth.users values ('${id}');insert into owners values ('${id}');update content set published=false where slug='vision';set role anon`,
);
assert.equal(await count("content"), 11);
await assert.rejects(sql("select * from contact_messages"));
await assert.rejects(sql("delete from content"));
let message = {
  name: "Test",
  email: "test@example.com",
  subject: "Test",
  message: "An example message.",
};
const send = (obj) =>
  pg.query("select submit_message($1::jsonb)", [JSON.stringify(obj)]);
await assert.rejects(send({ ...message, email: "bad" }));
await assert.rejects(send({ ...message, website: "spam" }));
for (let i = 0; i < 3; i++) await send(message);
await assert.rejects(send(message));
await sql("reset role;set role authenticated");
assert.equal(await count("contact_messages"), 0);
await sql(`set app.uid='${id}'`);
assert.equal(await count("contact_messages"), 3);
assert.equal(await count("content"), 12);
await sql(
  "update contact_messages set seen=true;update content set published=true",
);
await pg.close();
console.log(
  "PASS: seed, drafts, validation, honeypot, throttling, inbox isolation and owner updates",
);
