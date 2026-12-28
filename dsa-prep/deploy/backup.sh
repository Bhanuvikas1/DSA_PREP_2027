#!/bin/bash
# Runs in the backup container: one copy soon after the start, then one every 24 hours.
# On a new server the site first needs a moment to create its tables.
set -o pipefail
umask 077
sleep "$FIRST_COPY_AFTER"
while true; do
  file="/backups/dsa-prep-$(date +%F-%H%M).sql.gz"
  if mysqldump -h mysql -u prep --single-transaction --no-tablespaces dsa_prep | gzip > "$file.part"; then
    mv "$file.part" "$file"
    echo "Saved $file"
    find /backups -name 'dsa-prep-*.sql.gz' -mtime +14 -delete
  else
    rm -f "$file.part"
    echo "The backup failed" >&2
  fi
  sleep 86400
done
