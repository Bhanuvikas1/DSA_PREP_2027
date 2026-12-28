#!/bin/bash
# Runs in the backup container: one copy at the start, then one every 24 hours.
set -o pipefail
umask 077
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
