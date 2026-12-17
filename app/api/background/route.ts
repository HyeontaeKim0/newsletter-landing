import { getRandomImage } from "@/api/Unsplash";

export async function GET() {
  try {
    const image = await getRandomImage();
    return Response.json(image);
  } catch {
    return Response.json(
      { message: "배경 이미지를 가져오지 못했습니다." },
      { status: 502 },
    );
  }
}
