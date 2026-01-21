'use client';

import Link from 'next/link';

import ShootingStars from '@/components/decorations/shooting-star';
import StarBackground from '@/components/decorations/star-background';
import { AnimatedTooltip } from '@/components/ui/animated-tooltip';
import { StrapiImage } from '@/components/ui/strapi-image';
import { Button } from '../elements/button';

export function FormNextToSection({
  heading,
  sub_heading,
  form,
  section,
  social_media_icon_links,
}: {
  heading: string;
  sub_heading: string;
  form: any;
  section: any;
  social_media_icon_links: any;
  }) {
  
  // Filter valid users (có firstname và image)
  const validUsers = section?.users?.filter((user: any) => 
    user?.firstname && user?.image
  ) || [];

  return (
    <div className="w-full min-h-screen grid grid-cols-1 md:grid-cols-2 relative overflow-hidden">
      <div className="flex relative z-20 items-center w-full justify-center px-4 py-4 lg:py-40 sm:px-6 lg:flex-none lg:px-20  xl:px-24">
        <div className="mx-auto w-full max-w-md">
          <div>
            <h1 className="mt-8 text-2xl font-bold leading-9 tracking-tight text-white">
              {heading}
            </h1>
            <p className="mt-4 text-muted   text-sm max-w-sm">{sub_heading}</p>
          </div>

          <div className="py-10">
            <div>
              <form className="space-y-4">
                {form &&
                  form?.inputs?.map((input: any, index: number) => (
                    <div key={`form-input-${index}`}>
                      {input.type !== 'submit' && (
                        <label
                          htmlFor="name"
                          className="block text-sm font-medium leading-6 text-neutral-400 "
                        >
                          {input.name}
                        </label>
                      )}

                      <div className="mt-2">
                        {input.type === 'textarea' ? (
                          <textarea
                            rows={5}
                            id="message"
                            placeholder={input.placeholder}
                            className="block w-full bg-neutral-900  px-4 rounded-md border-0 py-1.5  shadow-aceternity text-neutral-100 placeholder:text-gray-400 focus:ring-2 focus:ring-neutral-400 focus:outline-none sm:text-sm sm:leading-6 "
                          />
                        ) : input.type === 'submit' ? (
                          <div>
                            <Button className="w-full mt-6">
                              {input.name}
                            </Button>
                          </div>
                        ) : (
                          <input
                            id="name"
                            type={input.type}
                            placeholder={input.placeholder}
                            className="block w-full bg-neutral-900 px-4 rounded-md border-0 py-1.5  shadow-aceternity text-neutral-100 placeholder:text-gray-400 focus:ring-2 focus:ring-neutral-400 focus:outline-none sm:text-sm sm:leading-6 "
                          />
                        )}
                      </div>
                    </div>
                  ))}
              </form>
            </div>
          </div>
          
        </div>
      </div>
      <div className="relative w-full py-10 md:py-0 z-20 overflow-visible md:flex border-l border-charcoal md:overflow-hidden bg-neutral-900 items-center justify-center">
        <StarBackground />
        <ShootingStars />
        <div className="max-w-sm mx-auto relative z-30">
          <div className="flex flex-row items-center justify-center mb-10 w-full">
            <AnimatedTooltip items={validUsers} />
          </div>
          <p
            className={
              'font-semibold text-xl text-center  text-muted text-balance'
            }
          >
            {section.heading}
          </p>
          <p
            className={
              'font-normal text-base text-center text-neutral-500  mt-8 text-balance'
            }
          >
            {section.sub_heading}
          </p>
          <div className="flex mt-4 items-center justify-center space-x-4 py-4 relative z-40">
            {social_media_icon_links.map((social: any) => (
              <Link 
                href={social.link[0]?.URL || '#'} 
                target="_blank"
                rel="noopener noreferrer"
                key={social.id}
                className="hover:opacity-70 hover:scale-110 transition-all duration-200 cursor-pointer relative z-50"
              >
                <StrapiImage
                  src={social.image?.url}
                  alt={social.image?.alternativeText || social.link[0]?.text || ''}
                  width={32}
                  height={32}
                  className="object-contain rounded-full"
                />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
