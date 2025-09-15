import { ClockIcon, HeartIcon, MinusIcon, PlusIcon, XIcon } from "lucide-react";
import React, { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";

const nutritionData = [
  {
    icon: "/figmaAssets/carbs.svg",
    value: "65g carbs",
    className: "w-[127px]",
  },
  {
    icon: "/figmaAssets/proteins.svg",
    value: "27g proteins",
    className: "w-[143px]",
  },
  {
    icon: "/figmaAssets/calories.svg",
    value: "120 Kcal",
    className: "w-[111px]",
  },
  {
    icon: "/figmaAssets/fats.svg",
    value: "91g fats",
    className: "w-[110px]",
  },
];

const ingredientsData = [
  {
    name: "Tortilla Chips",
    quantity: 2,
    image: "/figmaAssets/pngwing.png",
    hasBlur: true,
    blurClass:
      "w-[25px] h-[25px] top-[7px] left-px rounded-[12.5px] absolute bg-[#929494] blur-[1px]",
  },
  {
    name: "Avocado",
    quantity: 1,
    image: "/figmaAssets/pngitem-267538-1.png",
    hasBlur: true,
    blurClass:
      "w-4 h-[22px] top-1.5 left-0.5 rounded-[7.96px/11px] rotate-[-8.50deg] absolute bg-[#929494] blur-[1px]",
    imageClass: "w-[19px] h-[27px] top-0 left-[3px]",
    containerClass: "w-[22px] h-[29px] top-2.5 left-[11px]",
  },
  {
    name: "Red Cabbage",
    quantity: 9,
    image: "/figmaAssets/pngitem-4288222-1.png",
    imageClass: "w-[30px] h-[29px] top-[11px] left-[7px]",
  },
  {
    name: "Peanuts",
    quantity: 1,
    image: "/figmaAssets/pngitem-1252977-1.png",
    imageClass: "w-8 h-8 top-2 left-2",
  },
  {
    name: "Red Onions",
    quantity: 1,
    image: "/figmaAssets/pngwing-1.png",
    hasBlur: true,
    blurClass:
      "w-[25px] h-[17px] top-[9px] left-px rounded-[12.5px/8.5px] absolute bg-[#929494] blur-[1px]",
    extraBlur:
      "w-[22px] h-[15px] top-3 left-[9px] rounded-[11px/7.5px] absolute bg-[#929494] blur-[1px]",
  },
];

const relatedRecipes = [
  {
    name: "Egg & Avo...",
    image: "/figmaAssets/image-1.png",
  },
  {
    name: "Bowl of r...",
    image: "/figmaAssets/image-2.png",
  },
  {
    name: "Chicken S...",
    image: "/figmaAssets/image-3.png",
  },
];

export const DetailsScan = (): JSX.Element => {
  const [quantities, setQuantities] = useState(
    ingredientsData.reduce(
      (acc, ingredient, index) => {
        acc[index] = ingredient.quantity;
        return acc;
      },
      {} as Record<number, number>,
    ),
  );

  const updateQuantity = (index: number, change: number) => {
    setQuantities((prev) => ({
      ...prev,
      [index]: Math.max(0, prev[index] + change),
    }));
  };

  return (
    <div className="bg-[#ffffff] grid justify-items-center [align-items:start] w-screen">
      <div className="bg-[#ffffff] overflow-hidden w-[375px] h-[1563px] relative">
        <div className="absolute w-[648px] h-[1882px] top-[-319px] left-[-133px]">
          <div className="w-[648px] h-[946px] top-0 absolute left-0">
            <div className="relative w-[375px] h-[627px] top-[319px] left-[133px] bg-[url(/figmaAssets/hermes-rivera-ozble-eg1mg-unsplash-1.png)] bg-cover bg-[50%_50%]">
              <div className="h-[220px] bg-[linear-gradient(180deg,rgba(255,255,255,1)_0%,rgba(255,255,255,0)_85%)]" />
            </div>
          </div>

          <img
            className="absolute w-[375px] h-[1333px] top-[549px] left-[133px]"
            alt="Bg"
            src="/figmaAssets/bg.png"
          />

          <div className="absolute w-[327px] h-[1231px] top-[639px] left-[157px]">
            <div className="gap-6 absolute top-[220px] left-0 inline-flex flex-col items-start">
              <Tabs defaultValue="ingredients" className="w-full">
                <TabsList className="inline-flex items-start p-1 relative flex-[0_0_auto] bg-neutralgrey-4 rounded-2xl h-auto">
                  <TabsTrigger
                    value="ingredients"
                    className="px-[35px] py-3 bg-brandprimary data-[state=active]:bg-brandprimary flex w-[159px] items-center justify-center gap-2.5 relative rounded-2xl data-[state=active]:text-neutraltrue-white text-neutraltrue-white h-auto"
                  >
                    <div className="relative w-fit mt-[-1.00px] ml-[-10.50px] mr-[-10.50px] font-body-normal-bold font-[number:var(--body-normal-bold-font-weight)] text-[length:var(--body-normal-bold-font-size)] tracking-[var(--body-normal-bold-letter-spacing)] leading-[var(--body-normal-bold-line-height)] [font-style:var(--body-normal-bold-font-style)]">
                      Ingredients
                    </div>
                  </TabsTrigger>

                  <TabsTrigger
                    value="instructions"
                    className="px-[52px] py-3 bg-neutralgrey-4 data-[state=inactive]:bg-neutralgrey-4 flex w-[159px] items-center justify-center gap-2.5 relative rounded-2xl data-[state=inactive]:text-neutraldark text-neutraldark h-auto"
                  >
                    <div className="relative w-fit mt-[-1.00px] ml-[-31.00px] mr-[-31.00px] font-body-normal-bold font-[number:var(--body-normal-bold-font-weight)] text-[length:var(--body-normal-bold-font-size)] tracking-[var(--body-normal-bold-letter-spacing)] leading-[var(--body-normal-bold-line-height)] [font-style:var(--body-normal-bold-font-style)]">
                      Instructions
                    </div>
                  </TabsTrigger>
                </TabsList>

                <TabsContent
                  value="ingredients"
                  className="relative w-[327px] h-[595px] mt-6"
                >
                  <div className="gap-6 relative inline-flex flex-col items-start">
                    <div className="gap-3 relative flex-[0_0_auto] inline-flex flex-col items-start">
                      <div className="relative w-[333px] h-[51px] mr-[-6.00px]">
                        <div className="absolute top-0 left-0 font-body-xlarge-bold font-[number:var(--body-xlarge-bold-font-weight)] text-dark text-[length:var(--body-xlarge-bold-font-size)] tracking-[var(--body-xlarge-bold-letter-spacing)] leading-[var(--body-xlarge-bold-line-height)] whitespace-nowrap [font-style:var(--body-xlarge-bold-font-style)]">
                          Ingredients
                        </div>

                        <div className="absolute top-7 left-0 font-body-normal-regular font-[number:var(--body-normal-regular-font-weight)] text-[#748189] text-[length:var(--body-normal-regular-font-size)] tracking-[var(--body-normal-regular-letter-spacing)] leading-[var(--body-normal-regular-line-height)] whitespace-nowrap [font-style:var(--body-normal-regular-font-style)]">
                          6 Item
                        </div>

                        <Button
                          variant="ghost"
                          className="absolute top-0.5 left-[218px] font-body-normal-bold font-[number:var(--body-normal-bold-font-weight)] text-brandsecondary text-[length:var(--body-normal-bold-font-size)] text-right tracking-[var(--body-normal-bold-letter-spacing)] leading-[var(--body-normal-bold-line-height)] whitespace-nowrap [font-style:var(--body-normal-bold-font-style)] p-0 h-auto"
                        >
                          Add All to Cart
                        </Button>
                      </div>

                      {ingredientsData.map((ingredient, index) => (
                        <Card
                          key={index}
                          className="inline-flex flex-col items-start gap-2.5 p-4 relative flex-[0_0_auto] bg-neutraltrue-white rounded-2xl shadow-card-shadow border-0"
                        >
                          <CardContent className="relative w-[297px] h-12 mr-[-2.00px] p-0">
                            <div className="inline-flex items-center justify-center gap-1.5 absolute top-3 left-[225px]">
                              <Button
                                variant="ghost"
                                size="icon"
                                className="w-6 h-6 p-0"
                                onClick={() => updateQuantity(index, -1)}
                              >
                                <MinusIcon className="w-6 h-6" />
                              </Button>

                              <div className="relative w-2.5 font-body-normal-medium font-[number:var(--body-normal-medium-font-weight)] text-neutraldark text-[length:var(--body-normal-medium-font-size)] text-center tracking-[var(--body-normal-medium-letter-spacing)] leading-[var(--body-normal-medium-line-height)] [font-style:var(--body-normal-medium-font-style)]">
                                {quantities[index]}
                              </div>

                              <Button
                                variant="ghost"
                                size="icon"
                                className="w-6 h-6 p-0"
                                onClick={() => updateQuantity(index, 1)}
                              >
                                <PlusIcon className="w-6 h-6" />
                              </Button>
                            </div>

                            <div className="absolute w-12 h-12 top-0 left-0 bg-neutralgrey-4 rounded-lg">
                              <div
                                className={`relative ${ingredient.containerClass || "w-8 h-8 top-2 left-2"}`}
                              >
                                {ingredient.hasBlur && (
                                  <>
                                    <div className={ingredient.blurClass} />
                                    {ingredient.extraBlur && (
                                      <div className={ingredient.extraBlur} />
                                    )}
                                  </>
                                )}

                                <img
                                  className={`absolute object-cover ${ingredient.imageClass || "w-8 h-8 top-0 left-0"}`}
                                  alt={ingredient.name}
                                  src={ingredient.image}
                                />
                              </div>
                            </div>

                            <div className="absolute top-3.5 left-16 font-body-large-bold font-[number:var(--body-large-bold-font-weight)] text-neutraldark text-[length:var(--body-large-bold-font-size)] tracking-[var(--body-large-bold-letter-spacing)] leading-[var(--body-large-bold-line-height)] whitespace-nowrap [font-style:var(--body-large-bold-font-style)]">
                              {ingredient.name}
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>

                    <Button className="flex w-[327px] items-center justify-center gap-2.5 px-[146px] py-4 relative flex-[0_0_auto] bg-brandsecondary rounded-2xl h-auto hover:bg-brandsecondary/90">
                      <div className="relative w-fit mt-[-2.00px] ml-[-40.50px] mr-[-40.50px] font-body-normal-bold font-[number:var(--body-normal-bold-font-weight)] text-neutraltrue-white text-[length:var(--body-normal-bold-font-size)] text-center tracking-[var(--body-normal-bold-letter-spacing)] leading-[var(--body-normal-bold-line-height)] [font-style:var(--body-normal-bold-font-style)]">
                        Add To Cart
                      </div>
                    </Button>
                  </div>
                </TabsContent>

                <TabsContent
                  value="instructions"
                  className="relative w-[327px] h-[595px] mt-6"
                >
                  <div className="gap-6 relative inline-flex flex-col items-start">
                    <div className="text-center p-8">
                      <p className="font-body-normal-regular text-neutralgrey-1">
                        Instructions content would go here
                      </p>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>

              <Separator className="relative w-[327px] h-px" />

              <div className="relative w-[298px] h-[86px]">
                <div className="absolute top-[38px] left-[60px] font-body-normal-medium font-[number:var(--body-normal-medium-font-weight)] text-neutraldark text-[length:var(--body-normal-medium-font-size)] tracking-[var(--body-normal-medium-letter-spacing)] leading-[var(--body-normal-medium-line-height)] whitespace-nowrap [font-style:var(--body-normal-medium-font-style)]">
                  Natalia Luca
                </div>

                <div className="absolute top-[62px] left-[60px] font-body-small-regular font-[number:var(--body-small-regular-font-weight)] text-neutralgrey-1 text-[length:var(--body-small-regular-font-size)] tracking-[var(--body-small-regular-letter-spacing)] leading-[var(--body-small-regular-line-height)] whitespace-nowrap [font-style:var(--body-small-regular-font-style)]">
                  I'm the author and recipe developer.
                </div>

                <div className="w-12 h-12 top-[38px] absolute left-0">
                  <div className="relative w-[50px] h-[50px] -top-px -left-px bg-neutralgrey-2 rounded-[25px] border border-solid border-[#6fb9be]">
                    <Avatar className="w-12 h-12">
                      <AvatarImage
                        src="/figmaAssets/mask-group.png"
                        alt="Natalia Luca"
                      />
                      <AvatarFallback>NL</AvatarFallback>
                    </Avatar>
                  </div>
                </div>

                <div className="absolute h-[26px] top-0 left-0 font-body-xlarge-bold font-[number:var(--body-xlarge-bold-font-weight)] text-[#0a2533] text-[length:var(--body-xlarge-bold-font-size)] tracking-[var(--body-xlarge-bold-letter-spacing)] leading-[var(--body-xlarge-bold-line-height)] whitespace-nowrap [font-style:var(--body-xlarge-bold-font-style)]">
                  Creator
                </div>
              </div>

              <div className="flex flex-col w-[327px] items-start gap-3 relative flex-[0_0_auto]">
                <div className="relative w-[331px] h-[26px] mr-[-4.00px]">
                  <div className="absolute h-[26px] top-0 left-0 font-body-xlarge-bold font-[number:var(--body-xlarge-bold-font-weight)] text-[#0a2533] text-[length:var(--body-xlarge-bold-font-size)] tracking-[var(--body-xlarge-bold-letter-spacing)] leading-[var(--body-xlarge-bold-line-height)] whitespace-nowrap [font-style:var(--body-xlarge-bold-font-style)]">
                    Related Recipes
                  </div>

                  <Button
                    variant="ghost"
                    className="absolute top-1 left-[283px] font-body-small-bold font-[number:var(--body-small-bold-font-weight)] text-brandsecondary text-[length:var(--body-small-bold-font-size)] tracking-[var(--body-small-bold-letter-spacing)] leading-[var(--body-small-bold-line-height)] whitespace-nowrap [font-style:var(--body-small-bold-font-style)] p-0 h-auto"
                  >
                    See All
                  </Button>
                </div>

                <div className="inline-flex items-start gap-4 relative flex-[0_0_auto] mr-[-5.00px]">
                  {relatedRecipes.map((recipe, index) => (
                    <Card
                      key={index}
                      className="relative w-[100px] h-[136px] bg-neutraltrue-white rounded-2xl border border-solid border-neutral-50 shadow-card-shadow"
                    >
                      <CardContent className="p-0">
                        <div className="absolute top-[98px] left-[7px] font-body-normal-regular font-[number:var(--body-normal-regular-font-weight)] text-neutraldark text-[length:var(--body-normal-regular-font-size)] tracking-[var(--body-normal-regular-letter-spacing)] leading-[var(--body-normal-regular-line-height)] [font-style:var(--body-normal-regular-font-style)]">
                          {recipe.name}
                        </div>

                        <div
                          className={`absolute w-[84px] h-[84px] top-2 left-2 bg-[#c4c4c4] rounded-2xl bg-[url(${recipe.image})] bg-[100%_100%]`}
                        />
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </div>

            <div className="absolute w-[307px] h-24 top-[100px] left-0">
              <div className="grid grid-cols-2 gap-4 w-full">
                {nutritionData.slice(0, 2).map((item, index) => (
                  <div
                    key={index}
                    className={`flex items-center gap-3 h-10 ${item.className}`}
                  >
                    <div className="w-10 h-10 bg-neutralgrey-4 rounded-lg flex items-center justify-center">
                      <img
                        className="w-6 h-6"
                        alt={item.value}
                        src={item.icon}
                      />
                    </div>
                    <div className="font-body-normal-medium font-[number:var(--body-normal-medium-font-weight)] text-[#0a2533] text-[length:var(--body-normal-medium-font-size)] tracking-[var(--body-normal-medium-letter-spacing)] leading-[var(--body-normal-medium-line-height)] [font-style:var(--body-normal-medium-font-style)]">
                      {item.value}
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-4 w-full mt-4">
                {nutritionData.slice(2).map((item, index) => (
                  <div
                    key={index + 2}
                    className={`flex items-center gap-3 h-10 ${item.className}`}
                  >
                    <div className="w-10 h-10 bg-neutralgrey-4 rounded-lg flex items-center justify-center">
                      <img
                        className="w-6 h-6"
                        alt={item.value}
                        src={item.icon}
                      />
                    </div>
                    <div className="font-body-normal-regular font-[number:var(--body-normal-regular-font-weight)] text-[#0a2533] text-[length:var(--body-normal-regular-font-size)] tracking-[var(--body-normal-regular-letter-spacing)] leading-[var(--body-normal-regular-line-height)] [font-style:var(--body-normal-regular-font-style)]">
                      {item.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="absolute w-[331px] h-[84px] top-0 left-0">
              <div className="absolute w-[69px] h-5 top-[9px] left-[260px]">
                <div className="top-0 left-[26px] text-[#748189] text-[length:var(--body-small-regular-font-size)] leading-[var(--body-small-regular-line-height)] absolute font-body-small-regular font-[number:var(--body-small-regular-font-weight)] tracking-[var(--body-small-regular-letter-spacing)] whitespace-nowrap [font-style:var(--body-small-regular-font-style)]">
                  15 Min
                </div>

                <ClockIcon className="absolute w-5 h-5 top-0 left-0 text-[#748189]" />
              </div>

              <div className="absolute w-[327px] top-[38px] left-0 [font-family:'Sofia_Pro-Regular',Helvetica] font-normal text-transparent text-base tracking-[0] leading-4">
                <span className="text-[#738189] leading-[23.2px]">
                  This Healthy Taco Salad is the universal delight of taco night{" "}
                </span>

                <Button
                  variant="ghost"
                  className="font-body-normal-medium font-[number:var(--body-normal-medium-font-weight)] text-[#032628] leading-[var(--body-normal-medium-line-height)] [font-style:var(--body-normal-medium-font-style)] tracking-[var(--body-normal-medium-letter-spacing)] text-[length:var(--body-normal-medium-font-size)] p-0 h-auto"
                >
                  View More
                </Button>
              </div>

              <h1 className="absolute top-0 left-0 font-heading-heading-3 font-[number:var(--heading-heading-3-font-weight)] text-dark text-[length:var(--heading-heading-3-font-size)] tracking-[var(--heading-heading-3-letter-spacing)] leading-[var(--heading-heading-3-line-height)] whitespace-nowrap [font-style:var(--heading-heading-3-font-style)]">
                Healthy Taco Salad
              </h1>
            </div>
          </div>
        </div>

        <div className="fixed w-[375px] h-[108px] top-0 left-0">
          <div className="absolute w-[375px] h-11 top-0 left-0">
            <div className="relative h-11">
              <img
                className="absolute w-6 h-[11px] top-[17px] left-[336px]"
                alt="Battery"
                src="/figmaAssets/battery.png"
              />

              <img
                className="absolute w-[15px] h-[11px] top-[17px] left-[316px]"
                alt="Wifi"
                src="/figmaAssets/wifi.svg"
              />

              <img
                className="absolute w-[17px] h-[11px] top-[18px] left-[294px]"
                alt="Cellular connection"
                src="/figmaAssets/cellular-connection.svg"
              />

              <div className="h-[21px] top-[13px] left-[21px] absolute w-[54px]">
                <div className="top-0.5 left-0 [font-family:'SF_Pro_Text-Regular',Helvetica] font-normal text-mainblack text-sm text-center tracking-[-0.28px] leading-[normal] absolute w-[54px]">
                  <span className="text-[#22172a] tracking-[-0.04px]">
                    9:41
                  </span>
                </div>
              </div>
            </div>
          </div>

          <header className="absolute w-[375px] h-16 top-11 left-0 bg-transparent">
            <Button
              variant="ghost"
              size="icon"
              className="absolute w-10 h-10 top-3 left-[311px] bg-neutraltrue-white rounded-[10px] shadow-card-shadow hover:bg-neutraltrue-white/90"
            >
              <HeartIcon className="w-6 h-6" />
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="absolute w-10 h-10 top-3 left-6 bg-neutraltrue-white rounded-[10px] border border-solid border-[#ffffff] shadow-card-shadow hover:bg-neutraltrue-white/90"
            >
              <XIcon className="w-6 h-6" />
            </Button>
          </header>
        </div>
      </div>
    </div>
  );
};
