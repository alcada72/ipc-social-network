import Stories from "./StoriesItem";
import StoriesPost from "./StoriesPost";

export default function StoriesAreas() {
  return (
    <div className="flex flex-row items-center gap-2
     w-screen max-w-lg overflow-hidden overflow-x-auto p-1.5 ">
      <div className="flex flex-row items-center gap-2">
        <StoriesPost />
        <Stories />
        <Stories />
        <Stories />
        <Stories />
        <Stories />
        <Stories />
        <Stories />
        <Stories />
        <Stories />
        <Stories />
        <Stories />
        <Stories />
        <Stories />
        <Stories />
        <Stories />
      </div>
    </div>
  );
}
