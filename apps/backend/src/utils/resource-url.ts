/**
 * A link back into the web app for a resource a tool just wrote. `frontendUrl`
 * is `FRONTEND_URL` (`frontendBaseUrl()`), a required deployment setting, so a
 * link always exists.
 */
export function buildResourceUrl(
  frontendUrl: string,
  orgId: string,
  workspaceId: string,
  resourcePath: string,
): string {
  const base = frontendUrl.replace(/\/+$/, "");
  return `${base}/${orgId}/workspace/${workspaceId}/${resourcePath}`;
}

/**
 * Build a URL to a specific chat in the web app.
 * This is a common resource path used by tools and triggers.
 */
export function buildChatUrl(
  frontendUrl: string,
  orgId: string,
  workspaceId: string,
  chatId: string,
): string {
  return buildResourceUrl(frontendUrl, orgId, workspaceId, `chat/${chatId}`);
}

/**
 * Build a URL to a specific kanban board in the web app.
 */
export function buildBoardUrl(
  frontendUrl: string,
  orgId: string,
  workspaceId: string,
  boardId: string,
): string {
  return buildResourceUrl(frontendUrl, orgId, workspaceId, `boards/${boardId}`);
}

/**
 * Build a URL to a specific kanban card in the web app.
 */
export function buildCardUrl(
  frontendUrl: string,
  orgId: string,
  workspaceId: string,
  boardId: string,
  cardId: string,
): string {
  return buildResourceUrl(
    frontendUrl,
    orgId,
    workspaceId,
    `boards/${boardId}/cards/${cardId}`,
  );
}
