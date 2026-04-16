import Image from 'next/image';
import avatar from '@/assets/images/introduce/avatar.png';
import bgIntroduce from '@/assets/images/introduce/bg-introduce-1.png';
import bgIntroduce2 from '@/assets/images/introduce/bg-introduce-2.png';
import bgHeader from '@/assets/images/introduce/bgHeaderIntroduce.png';
import { CardDecor } from './CardDecor';
import { FormReceiveEmail } from './FormReceiveEmail';

function Introduce() {
  const imgFake1s = Array.from(
    { length: 3 },
    (_, i) => ({ id: `intro-${i}`, src: bgIntroduce }),
  );
  const imgFake2s = Array.from(
    { length: 6 },
    (_, i) => ({ id: `featured-${i}`, src: bgIntroduce2 }),
  );

  return (
    <div className="py-14">
      <Image src={bgHeader} alt="background" />
      <div className="flex flex-col items-center gap-1 pt-28">
        <h2 className="text-xl font-bold text-[#5894D4]">THINKMATH ACADEMY</h2>
        {/* eslint-disable-next-line tailwindcss/no-custom-classname */}
        <div className="text-6xl relative font-bold">
          <span className="relative z-10">Giới thiệu</span>
          <Image
            src="/images/icons/svgsDecorate/decor-title.svg"
            width={48}
            height={48}
            alt=""
            className="absolute top-5 size-full"
          />
        </div>
      </div>
      <div className="relative"></div>
      <div className="mb-32 mt-16 flex items-center gap-60">
        <div className="relative flex h-[491px] w-[36%] items-center rounded-r-[20px] bg-amberGold">
          <div className="absolute right-[-196px] flex aspect-square w-[56.48%] rounded-full border-[10px] border-white">
            <Image
              src={avatar}
              alt="picture"
              fill
              className="rounded-full object-cover"
            />
            <div className="absolute bottom-12 flex translate-x-1/2 gap-7">
              <Image
                src="/images/icons/btn-phone.svg"
                width={48}
                height={48}
                alt=""
              />
              <Image
                src="/images/icons/btn-message.svg"
                width={48}
                height={48}
                alt=""
              />
              <Image
                src="/images/icons/btn-mail.svg"
                width={48}
                height={48}
                alt=""
              />
            </div>
            <Image
              src="/images/icons/svgsDecorate/twinkleWhite.svg"
              width={29}
              height={32}
              alt=""
              className="absolute left-[-47px] top-1/2 -translate-x-1/2 -translate-y-1/2"
            />
            <Image
              src="/images/icons/svgsDecorate/twinkleYellow.svg"
              width={20}
              height={22}
              alt=""
              className="absolute right-3 top-0"
            />
          </div>
        </div>

        <div className="ml-9 flex w-[23%] flex-col gap-3">
          <span className="text-2xl font-bold">Thạc sĩ</span>
          <span className="text-4xl font-bold text-darkblue">
            Hồ Thị Thảo Trang
          </span>
          <span className="text-lg">Giảng viên công nghệ phần mềm</span>
          <div className="pt-3 font-semibold">
            <div className="flex items-baseline gap-4">
              <div className="size-[6px] min-w-[6px] rounded-full bg-amberGold"></div>
              <span>
                Học bổng toàn phần tại Đại học Bách khoa Tomsk, Liên bang Nga,
                chuyên ngành Công nghệ Phần mềm. Tốt nghiệp loại xuất sắc.
              </span>
            </div>
            <div className="flex items-baseline gap-4">
              <div className="size-[6px] min-w-[6px] rounded-full bg-amberGold"></div>
              <span>
                Giảng viên Công nghệ Phần mềm, Đại học Mỏ Địa Chất Trên 15 năm
                kinh nghiệm giảng dạy và luyện thi các kỳ thi Toán quốc tế và
                Tin học trên cấp quốc gia.
              </span>
            </div>
            <div className="flex items-baseline gap-4">
              <div className="size-[6px] min-w-[6px] rounded-full bg-amberGold"></div>
              <span>
                Tác giả nhiều tài liệu về công nghệ và sách cho học sinh, sinh
                viên như Lâp trình cho thiết bị di động trên nền tảng Android..
              </span>
            </div>
          </div>
        </div>

        <Image
          src="/images/icons/svgsDecorate/decor-01.svg"
          width={48}
          height={48}
          alt=""
          className="absolute right-0 w-[15.6%]"
        />
      </div>
      <div className="mx-auto max-w-[calc(100%-624px)]">
        {/* INTRODUCE COURSE */}
        <div className="flex flex-wrap items-center justify-between">
          <div className="flex w-[43.75%] flex-col gap-8">
            <h3 className="text-[40px] font-bold">Giới thiệu về khoá học</h3>
            <p className="font-semibold">
              ThinkMath cung cấp kiến thức nền tảng, giúp học sinh nắm vững
              những vấn đề cơ bản và bổ sung các chuyên đề, kiến thức mở rộng
              của toán Mỹ và toán Singapore, hướng đến đối tượng là các em học
              sinh khá - giỏi, có nhu cầu nâng cao kiến thức, mở rộng các kiến
              thức sách giáo khoa từ đó giúp các em tham gia các kì thi chọn đội
              tuyển, chuẩn bị và dự thi các kì thi Toán học trong nước và quốc
              tế.
            </p>
            <p className="font-semibold">
              ThinkMath cung cấp kiến thức nền tảng, giúp học sinh nắm vững
              những vấn đề cơ bản và bổ sung các chuyên đề, kiến thức mở rộng
              của toán Mỹ và toán Singapore, hướng đến đối tượng là các em học
              sinh khá - giỏi, có nhu cầu nâng cao kiến thức, mở rộng các kiến
              thức sách giáo khoa từ đó giúp các em tham gia các kì thi chọn đội
              tuyển, chuẩn bị và dự thi các kì thi Toán học trong nước và quốc
              tế.
            </p>
          </div>
          <div className="relative aspect-[1.7] w-[49%]">
            <Image
              src={bgIntroduce}
              alt="picture"
              fill
              className="rounded-[20px] object-cover"
            />
          </div>
        </div>

        <div className="mb-28  mt-[72px] flex items-center">
          <Image
            src="/images/icons/svgsDecorate/decor-introduce.svg"
            width={48}
            height={48}
            alt=""
            className="absolute left-0 w-[102px]"
          />

          <div className="grid grid-cols-3 gap-4">
            {imgFake1s.map(item => (
              <Image
                key={item.id}
                src={item.src}
                alt="picture"
                width={417}
                height={245}
                className="rounded-[10px] object-cover"
              />
            ))}
          </div>
        </div>

        {/* FEATURED IMAGE */}
        <div className="mb-16 flex flex-col items-center gap-1">
          <h2 className="text-xl font-bold text-[#5894D4]">
            THINKMATH ACADEMY
          </h2>
          {/* eslint-disable-next-line tailwindcss/no-custom-classname */}
          <div className="text-6xl relative font-bold">
            <span className="relative z-10">Hình ảnh tiêu biểu</span>
            <Image
              src="/images/icons/svgsDecorate/decor-title.svg"
              width={48}
              height={48}
              alt=""
              className="absolute right-0 top-5 h-full w-[261px]"
            />
          </div>
        </div>
        <div className="relative z-10 grid grid-cols-3 gap-x-8 gap-y-9">
          {imgFake2s.map(item => (
            <Image
              key={item.id}
              src={item.src}
              alt="picture"
              width={410}
              height={320}
              className="w-full rounded-[6px] object-cover p-1"
            />
          ))}
        </div>
        <div className="mt-12 flex items-center justify-center gap-[10px]">
          <div className="size-[10px] rounded-full bg-amberGold opacity-50"></div>
          <div className="size-[10px] rounded-full bg-amberGold opacity-50"></div>
          <div className="h-[10px] w-[60] rounded-full  bg-amberGold"></div>
          <div className="size-[10px] rounded-full bg-amberGold opacity-50"></div>
          <div className="size-[10px] rounded-full bg-amberGold opacity-50"></div>
        </div>
      </div>
      <div className="relative my-28">
        <Image
          src="/images/icons/svgsDecorate/decor-introduce-2.svg"
          width={48}
          height={48}
          alt=""
          className="absolute -top-1/2 right-0 w-[32.3%] -translate-y-1/2"
        />
        <Image
          src="/images/icons/svgsDecorate/decor-introduce-3.svg"
          width={48}
          height={48}
          alt=""
          className="absolute left-0 w-[23%]"
        />
        <div className="relative mx-auto max-w-[calc(100%-624px)]">
          <FormReceiveEmail />
          <div className="absolute -top-5 right-[600px] z-10">
            <CardDecor className="rotate-[-15deg]" />
          </div>
        </div>
      </div>
    </div>
  );
}

export { Introduce };
