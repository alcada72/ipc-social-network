import { HomeFeed } from "@/components/home/home-feed";
import { HomeHeader } from "@/components/home/home-header";
import StoriesAreas from "@/components/stories/StoriesAreas";
import { TweetPost } from "@/components/tweet/tweet-post";
import { Suspense } from "react";

export default function page() {
  return (
    <div>
      <HomeHeader />
      <TweetPost redirect />
      <StoriesAreas/>
      <Suspense fallback={<div>Carregando...</div>}>
        <HomeFeed />
      </Suspense>
    </div>
  );
}
