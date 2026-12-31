-- Northstar SAT D1 schema (SQLite). Apply with:
--   npx wrangler d1 execute northstar-sat --remote --file=worker/schema.sql
-- Shared questions have owner_id NULL and stay read-only.

create table if not exists users (
  id text primary key,
  token_hash text not null unique,
  display_name text not null default 'Student',
  phone text,
  grade text,
  target_score integer,
  test_date text,
  daily_goal integer not null default 20,
  current_streak integer not null default 0,
  longest_streak integer not null default 0,
  last_activity_date text,
  diagnostic_completed integer not null default 0,
  onboarding_completed integer not null default 0,
  onboarding_step integer not null default 0,
  progress_saved_at text,
  khan_username text,
  google_refresh_token text,
  google_connected integer not null default 0,
  created_at text not null default (datetime('now'))
);

create table if not exists daily_activity (
  user_id text not null,
  activity_date text not null,
  questions_answered integer not null default 0,
  questions_correct integer not null default 0,
  minutes_studied integer not null default 0,
  goal_met integer not null default 0,
  primary key (user_id, activity_date)
);

create table if not exists questions (
  id text primary key,
  section text not null,
  domain text not null,
  skill text not null,
  question_type_archetype text not null,
  content_type text not null,
  difficulty text not null,
  format text not null,
  passage_html text,
  prompt_html text not null,
  table_or_svg_data text,
  correct_answer text not null,
  overall_explanation text not null,
  hints text not null default '[]',
  james_lu_tip text,
  target_time_sec integer not null default 75,
  module_pool text not null default 'any',
  source text not null default 'seed',
  owner_id text,
  import_key text,
  created_at text not null default (datetime('now'))
);

create table if not exists question_choices (
  question_id text not null,
  label text not null,
  content_html text not null,
  explanation text not null,
  is_correct integer not null default 0,
  primary key (question_id, label)
);

create table if not exists test_sessions (
  id text primary key,
  user_id text not null,
  mode text not null,
  status text not null default 'in_progress',
  current_section text,
  current_module integer,
  rw_module2_route text,
  math_module2_route text,
  rw_score integer,
  math_score integer,
  total_score integer,
  started_at text not null default (datetime('now')),
  completed_at text
);

create table if not exists test_modules (
  id text primary key,
  session_id text not null,
  section text not null,
  module_number integer not null,
  route text not null,
  time_limit_sec integer not null,
  time_remaining_sec integer not null,
  status text not null default 'in_progress',
  question_ids text not null default '[]',
  started_at text not null default (datetime('now')),
  submitted_at text
);

create table if not exists test_responses (
  session_id text not null,
  module_id text not null,
  question_id text not null,
  answer text,
  is_correct integer,
  flagged integer not null default 0,
  eliminated_choices text not null default '[]',
  time_spent_sec integer not null default 0,
  answered_at text,
  primary key (module_id, question_id)
);

create table if not exists user_skill_mastery (
  user_id text not null,
  dimension_type text not null,
  dimension_key text not null,
  section text,
  attempts integer not null default 0,
  correct integer not null default 0,
  total_time_sec integer not null default 0,
  avg_time_sec real not null default 0,
  target_time_sec integer not null default 75,
  accuracy real not null default 0,
  mastery_score real not null default 0,
  pacing_flag text not null default 'on_pace',
  updated_at text not null default (datetime('now')),
  primary key (user_id, dimension_type, dimension_key)
);

create table if not exists mistake_queue (
  user_id text not null,
  question_id text not null,
  review_stage integer not null default 0,
  next_review_at text not null,
  last_result text,
  times_missed integer not null default 1,
  resolved integer not null default 0,
  updated_at text not null default (datetime('now')),
  primary key (user_id, question_id)
);

create table if not exists study_plan_items (
  id text primary key,
  user_id text not null,
  title text not null,
  reason text not null,
  filter text not null default '{}',
  priority integer not null default 1,
  status text not null default 'pending',
  created_at text not null default (datetime('now'))
);

create table if not exists practice_attempts (
  id text primary key,
  user_id text not null,
  question_id text not null,
  answer text,
  is_correct integer not null,
  time_spent_sec integer not null default 0,
  hints_used integer not null default 0,
  source text not null default 'practice',
  created_at text not null default (datetime('now'))
);

create table if not exists prior_scores (
  id text primary key,
  user_id text not null,
  exam_name text not null,
  score_label text not null,
  score_value text not null,
  taken_on text,
  created_at text not null default (datetime('now'))
);

create table if not exists khan_progress (
  user_id text not null,
  course_name text not null,
  mastery_percent integer not null default 0,
  source text not null default 'student',
  updated_at text not null default (datetime('now')),
  primary key (user_id, course_name)
);

create table if not exists study_blocks (
  id text primary key,
  user_id text not null,
  title text not null,
  starts_at text not null,
  ends_at text not null,
  deadline_at text,
  notes text,
  google_event_id text,
  created_at text not null default (datetime('now'))
);

create table if not exists oauth_states (
  state text primary key,
  user_id text not null,
  redirect_uri text not null,
  created_at text not null default (datetime('now'))
);

create table if not exists page_progress (
  user_id text not null,
  page text not null,
  state text not null default '{}',
  saved_at text not null default (datetime('now')),
  primary key (user_id, page)
);

create table if not exists user_snapshots (
  user_id text primary key,
  state text not null,
  saved_at text not null default (datetime('now'))
);

create table if not exists rate_limit_events (
  id text primary key,
  bucket text not null,
  subject text not null,
  created_at text not null default (datetime('now'))
);

create table if not exists app_runtime_secrets (
  name text primary key,
  value text not null,
  created_at text not null default (datetime('now'))
);

create index if not exists questions_owner_idx on questions (owner_id);
create index if not exists questions_section_idx on questions (section, domain);
create index if not exists rate_limit_lookup_idx on rate_limit_events (bucket, subject, created_at);
create index if not exists sessions_user_idx on test_sessions (user_id, started_at);
