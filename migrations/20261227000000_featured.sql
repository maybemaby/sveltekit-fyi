-- +goose Up
ALTER TABLE scans ADD COLUMN featured INTEGER;

-- +goose Down
ALTER TABLE scans DROP COLUMN featured;
