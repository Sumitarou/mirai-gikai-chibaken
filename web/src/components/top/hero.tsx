import Image from "next/image";
import { Container } from "@/components/layouts/container";
import { siteConfig } from "@/config/site.config";

export function Hero() {
  return (
    <div className="relative w-full h-[40vh] min-h-[300px] md:h-[35vh] bg-gradient-to-b from-[#C4DEEE] to-[#EEF7FB] overflow-hidden">
      <Container className="relative h-full flex items-center">
        <p className="font-bold text-xl md:text-2xl leading-relaxed max-w-[60%]">
          いま{siteConfig.councilName}で議論されていること <br />
          やさしい言葉で説明します
        </p>
        <div className="absolute right-4 top-1/2 -translate-y-1/2 h-[92%] aspect-[620/872]">
          <Image
            src="/img/chiba-municipalities-map.svg"
            alt="千葉県の市町村地図"
            fill
            priority
            className="object-contain"
            sizes="40vw"
          />
        </div>
      </Container>
      <p className="absolute bottom-1 right-2 text-[9px] text-gray-500">
        地図:{" "}
        <a
          href="https://commons.wikimedia.org/wiki/File:%E5%8D%83%E8%91%89%E7%9C%8C%E5%9C%B0%E5%9F%9F%E5%8C%BA%E5%88%86%E5%9B%B3.svg"
          target="_blank"
          rel="noreferrer"
          className="underline"
        >
          Lincun
        </a>{" "}
        / CC BY-SA 3.0（国土交通省 国土数値情報を使用）
      </p>
    </div>
  );
}
