export const getRandomImage = async () => {
  const accessKey = process.env.UNSPLASH_ACCESS_KEY;
  if (!accessKey) {
    throw new Error("UNSPLASH_ACCESS_KEY가 없습니다.");
  }

  const response = await fetch(
    `https://api.unsplash.com/photos/random?client_id=${accessKey}&orientation=landscape`,
    {
      cache: "no-store",
    },
  );

  if (!response.ok) {
    throw new Error(`Unsplash 요청 실패: ${response.status}`);
  }

  const data = await response.json();
  return {
    // full은 원본에 가깝고 용량이 크다. regular는 가로 1080이라 배경용으로 쓴다.
    url: data.urls.regular as string,
    alt: (data.alt_description ?? "background") as string,
  };
};
