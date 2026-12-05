-- QuickNotes Board — Database Schema
-- INTERNBOOT Web Development Programme 2026

CREATE DATABASE IF NOT EXISTS quicknotes_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE quicknotes_db;

CREATE TABLE IF NOT EXISTS notes (
  id      INT          NOT NULL AUTO_INCREMENT,
  title   VARCHAR(255) NOT NULL,
  content TEXT         NOT NULL,
  color   VARCHAR(20)  NOT NULL DEFAULT '#fef08a',
  created_at DATETIME  NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Sample data to get started
INSERT INTO notes (title, content, color) VALUES
  ('Welcome!',       'This is your QuickNotes board. Add, view, and delete sticky notes!', '#fef08a'),
  ('Meeting Notes',  'Discuss project timeline and deliverables with the team.',             '#bbf7d0'),
  ('Ideas',          'Build a dark mode toggle and note search feature.',                    '#bfdbfe'),
  ('Reminders',      'Submit the project before 9 PM on 06 June 2026!',                     '#fecaca');
