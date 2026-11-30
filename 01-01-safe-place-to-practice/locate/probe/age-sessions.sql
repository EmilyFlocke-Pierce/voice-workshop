-- Age every session so the 2-hour idle end can be observed.
UPDATE sessions SET last_seen_at = '2020-01-01T00:00:00.000Z';
