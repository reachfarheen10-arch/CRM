set -eo pipefail
STAMP=$(date -u +%Y%m%d-%H%M)
F=/backups/twenty-$STAMP.sql.gz
TMP=$F.partial
echo "backup-start $STAMP"
pg_dump --no-owner --format=plain "$DATABASE_URL" | gzip > "$TMP"
gunzip -t "$TMP"
SIZE=$(wc -c < "$TMP")
[ "$SIZE" -gt 100000 ] || { echo "backup-FAILED: dump only $SIZE bytes"; rm -f "$TMP"; exit 1; }
mv "$TMP" "$F"
BASE=${DATABASE_URL%/*}
psql -q -v ON_ERROR_STOP=1 "$DATABASE_URL" -c "DROP DATABASE IF EXISTS restore_check" -c "CREATE DATABASE restore_check"
trap 'psql -q "$DATABASE_URL" -c "DROP DATABASE IF EXISTS restore_check" >/dev/null 2>&1 || true' EXIT
gunzip -c "$F" | psql -q -v ON_ERROR_STOP=1 "$BASE/restore_check" > /dev/null
LIVE=$(psql -tA "$DATABASE_URL" -c "select count(*) from core.workspace")
REST=$(psql -tA "$BASE/restore_check" -c "select count(*) from core.workspace")
TABLES=$(psql -tA "$BASE/restore_check" -c "select count(*) from information_schema.tables where table_schema not in ('pg_catalog','information_schema')")
[ "$REST" -ge 1 ] && [ "$REST" = "$LIVE" ] || { echo "backup-FAILED: restore check workspaces live=$LIVE restored=$REST"; exit 1; }
echo "backup-ok $F $(du -h "$F" | cut -f1) restore-verified tables=$TABLES workspaces=$REST"
find /backups -name "*.sql.gz" -mtime +"$RETENTION_DAYS" -delete
find /backups -name "*.partial" -delete
ls -1 /backups | tail -5
