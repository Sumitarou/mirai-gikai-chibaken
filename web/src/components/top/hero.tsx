import Image from "next/image";
import { Container } from "@/components/layouts/container";
import { siteConfig } from "@/config/site.config";

export function Hero() {
  return (
    <div className="relative w-full h-[280px] md:h-[35vh] md:min-h-[300px] bg-gradient-to-b from-[#C4DEEE] to-[#EEF7FB] overflow-hidden">
      <Container className="relative h-full flex items-center gap-3 md:gap-0">
        <p className="font-bold text-lg leading-snug md:text-2xl md:leading-relaxed flex-1 min-w-0 md:max-w-[60%]">
          いま{siteConfig.councilName}で議論されていること <br />
          やさしい言葉で説明します
        </p>
        <div className="relative shrink-0 w-[34%] max-w-[140px] aspect-[620/872] md:absolute md:right-4 md:top-1/2 md:-translate-y-1/2 md:h-[92%] md:w-auto md:max-w-none">
          <Image
            src="/img/chiba-municipalities-map.svg"
            alt="千葉県の市町村地図"
            fill
            priority
            className="object-contain"
            sizes="(max-width: 767px) 34vw, 40vw"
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
