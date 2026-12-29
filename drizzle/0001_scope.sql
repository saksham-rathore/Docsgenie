CREATE EXTENSION IF NOT EXISTS vector;
GRANT SELECT, INSERT, UPDATE, DELETE ON "user", session, account, verification, organization, member, invitation, "rateLimit", workspace_profile TO lilt_app;
ALTER TABLE workspace_profile FORCE ROW LEVEL SECURITY;
CREATE POLICY workspace_read ON workspace_profile FOR SELECT TO lilt_app
USING (workspace_id = current_setting('app.workspace_id', true)
AND EXISTS (SELECT 1 FROM member WHERE "organizationId"=workspace_id AND "userId"=current_setting('app.user_id', true)));
CREATE POLICY workspace_write ON workspace_profile FOR ALL TO lilt_app
USING (workspace_id = current_setting('app.workspace_id', true)
AND EXISTS (SELECT 1 FROM member WHERE "organizationId"=workspace_id AND "userId"=current_setting('app.user_id', true) AND role IN ('admin','owner')));
