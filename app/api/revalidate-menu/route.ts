// app/api/revalidate-menu/route.ts
import { revalidateTag } from "next/cache";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const secret = searchParams.get("secret");

  if (secret !== process.env.REVALIDATE_SECRET) {
    return Response.json(
      {
        ok: false,
        message:
          "Invalid secret ... Please check your secret key or contact Zeidan -__- ",
      },
      { status: 401 },
    );
  }

  revalidateTag("rumi-deli-menu", "max");

  return Response.json({
    ok: true,
    revalidated: true,
    at: new Date().toISOString(),
  });
}
