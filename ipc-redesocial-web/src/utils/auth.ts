import nookies from "nookies";

export const TOKEN_KEY = "app@auth";
export const SLUG_KEY = "slug";

// Salvar cookie (Client ou Server)
export const saveAuth = (token: string, slug: string, ctx: any = null) => {
  nookies.set(ctx, TOKEN_KEY, token, {
    path: "/",
    maxAge: 60 * 60 * 24 * 7, // 7 dias
    sameSite: "lax",
  });

  nookies.set(ctx, SLUG_KEY, slug, {
    path: "/",
    maxAge: 60 * 60 * 24 * 7, // 7 dias
    sameSite: "lax",
  });
};

// Obter token (Client ou Server)
export const getToken = (ctx: any = null): string | null => {
  const cookies = nookies.get(ctx);
  return cookies[TOKEN_KEY] || null;
};

export const getSlug = (ctx: any = null): string | null => {
  const cookies = nookies.get(ctx);
  return cookies[SLUG_KEY] || null;
};

// Limpar cookies (Client ou Server)
export const clearAuth = (ctx: any = null) => {
  nookies.destroy(ctx, TOKEN_KEY, { path: "/" });
  nookies.destroy(ctx, SLUG_KEY, { path: "/" });
};
