import CoverPhoto from "@/components/profile/coverPhoto";
import { ProfileFeed } from "@/components/profile/profile-feed";
import { ImageViewer } from "@/components/ui/ImageViewer";
import SwitchTheme from "@/components/ui/SwitchTheme";
import { Button } from "@/components/ui/button";
import { SendMessageButton } from "@/components/ui/buttonSendMensagem";
import { FollowButton } from "@/components/ui/fellow-button";
import { GeneralHeader } from "@/components/ui/general-header";
import baseURL from "@/services/baseUrl";
import { faLink } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { cookies } from "next/headers";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";

type Props = {
  params: Promise<{ slug: string }>;
};

export const revalidate = 60; // revalida a cada 30 segundos

export default async function Page(props: Props) {
  const { slug } = await props.params;

  const cookieStore = await cookies();
  const token = cookieStore.get("app@auth")?.value;
  const currentSlug = cookieStore.get("slug")?.value;

  if (!token) return redirect("/");

  let infoUser = null;

  try {
    const response = await fetch(baseURL + `/user/${slug}`, {
      headers: { Authorization: `Bearer ${token}` },
      method: "GET",
    });
    const data = await response.json();

    infoUser = data;
  } catch (error) {
    console.log("Erro ao  " + error);
    redirect("/");
  }

  // Protege contra resposta malformada

  if (!infoUser.user) return redirect("/");

  const { name, avatar, cover, bio, link } = infoUser.user;
  const isMe = slug === currentSlug;
  return (
    <div>
      <GeneralHeader>
        <div className="flex justify-between items-center">
          <div>
            <div className="overflow-hidden">
              <div className="font-bold text-lg truncate block">{name}</div>
            </div>
            <div className="text-xs text-gray-500">@{infoUser.user.slug}</div>
          </div>
          <div className="block lg:hidden">
            <SwitchTheme hideLabel />
          </div>
        </div>
      </GeneralHeader>

      <section className="border-b-2 border-gray-900">
        <CoverPhoto cover={baseURL + cover} user={infoUser.user} />

        <div className="-mt-18 flex justify-between items-end px-6">
          <ImageViewer
            src={baseURL + avatar}
            alt={name}
            className="size-30 bg-gray-500  object-cover rounded-full border-2 border-black"
            user={infoUser.user}
          />

          {isMe ? (
            <div className="w-32">
              <Link href={`/${infoUser.user.slug}/edit`}>
                <Button label="Editar Perfil" size={2} />
              </Link>
            </div>
          ) : (
            <div className="w-50 items-end flex justify-end gap-2">
              <FollowButton
                slug={infoUser.user.slug}
                followers={infoUser.user.followers}
              />
              <SendMessageButton slug={infoUser.user.slug} />
            </div>
          )}
        </div>

        <div className="px-6 mt-4">
          <div className="font-bold text-xl">{name}</div>
          <div className="text-gray-500">@{slug}</div>
          <div className="py-5 text-lg text-gray-500">{bio}</div>

          {link && (
            <div className="flex gap-1 items-center">
              <FontAwesomeIcon icon={faLink} className="size-5" />
              <Link
                target="_blank"
                className="text-blue-300 hover:underline"
                href={link}
              >
                {link}
              </Link>
            </div>
          )}

          <div className="my-5 flex gap-6">
            <div className="text-xl text-gray-500">
              <span className="color">{infoUser.followingCount}</span> seguindo
            </div>
            <div className="text-xl text-gray-500">
              <span className="color">{infoUser.UserFollowersCount}</span>{" "}
              seguidores
            </div>
          </div>
        </div>
      </section>
      <Suspense fallback={<div>Carregando...</div>}>
        <ProfileFeed slug={infoUser.user.slug} />
      </Suspense>
    </div>
  );
}
