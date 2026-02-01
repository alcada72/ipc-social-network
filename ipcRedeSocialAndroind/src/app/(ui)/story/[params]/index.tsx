import StoryViewer from "@/components/home/story/StoryViewer";
import api from "@/service/api";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";

export default function StoryViewScreen() {
  const router = useRouter();
  const { params } = useLocalSearchParams<{ params: string }>();
  const [stories, setStories] = useState([]);

  const loadStories = async () => {
    const res = await api.get("/feed/stories");
    setStories(res.data.stories);
  };

  useEffect(() => {
    loadStories();
  }, [params]);

  if (!stories.length) return null;

  return (
    <StoryViewer
      storyGroups={stories}
      initialIndex={Number(params) || 0}
      onClose={() => router.back()}
    />
  );
}
