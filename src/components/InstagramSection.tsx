import React, { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { Heart, MessageCircle, ExternalLink } from 'lucide-react'

function InstagramIcon({ className = '', size = 20 }: { className?: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  )
}

// Feed URL oficial do Behold conectado à conta @aluizanutri
const BEHOLD_FEED_URL = 'https://feeds.behold.so/7dEzEt6bdOlRJQXVyakP'
const INSTAGRAM_PROFILE_URL = 'https://instagram.com/aluizanutri'

export interface InstagramPost {
  id: string
  permalink: string
  mediaType: string
  mediaUrl: string
  thumbnailUrl?: string
  caption?: string
  prunedCaption?: string
  likeCount?: number
  commentsCount?: number
  sizes?: {
    small?: { mediaUrl: string }
    medium?: { mediaUrl: string }
    large?: { mediaUrl: string }
  }
}

export interface BeholdFeedData {
  biography?: string
  profilePictureUrl?: string
  followersCount?: number
  followsCount?: number
  posts: InstagramPost[]
}

// Fallback estático com os dados reais já sincronizados para carregamento instantâneo
const FALLBACK_DATA: BeholdFeedData = {
  biography: "Nutricionista\nPós-graduanda em Nutrição Clínica\nAprendiz da nutrição e da vida que ela alimenta 🍒",
  profilePictureUrl: "https://cdn2.behold.pictures/jqIP11G4xZTA10S5dfq4CmpGIEx1/17841474031143357/profile.webp",
  followersCount: 62,
  followsCount: 16,
  posts: [
    {
      id: "18339683212302323",
      permalink: "https://www.instagram.com/p/DgQm4cHo-TF/",
      mediaType: "CAROUSEL_ALBUM",
      mediaUrl: "https://hop.behold.pictures/eyJ1IjoianFJUDExRzR4WlRBMTBTNWRmcTRDbXBHSUV4MSIsImYiOiI3ZEV6RXQ2YmRPbFJKUVhWeWFrUCIsInAiOiIxODMzOTY4MzIxMjMwMjMyMyIsImgiOiIxeW01dHIifQ.jpg?class=squareMedium",
      prunedCaption: "Pequenas adaptações, grandes possibilidades! 💌",
      likeCount: 10,
      commentsCount: 1,
      sizes: {
        medium: {
          mediaUrl: "https://hop.behold.pictures/eyJ1IjoianFJUDExRzR4WlRBMTBTNWRmcTRDbXBHSUV4MSIsImYiOiI3ZEV6RXQ2YmRPbFJKUVhWeWFrUCIsInAiOiIxODMzOTY4MzIxMjMwMjMyMyIsImgiOiIxeW01dHIifQ.jpg?class=squareMedium"
        }
      }
    },
    {
      id: "18456166750127553",
      permalink: "https://www.instagram.com/reel/DgGbdpkItVV/",
      mediaType: "VIDEO",
      mediaUrl: "https://hop.behold.pictures/eyJ1IjoianFJUDExRzR4WlRBMTBTNWRmcTRDbXBHSUV4MSIsImYiOiI3ZEV6RXQ2YmRPbFJKUVhWeWFrUCIsInAiOiIxODQ1NjE2Njc1MDEyNzU1MyIsImgiOiIxNndkdzZuIn0.jpg?class=squareMedium",
      prunedCaption: "Nem todo imprinting envolve lobos, romances e uma história de amor. Alguns envolvem metabolismo! ❤️",
      likeCount: 26,
      commentsCount: 6,
      sizes: {
        medium: {
          mediaUrl: "https://hop.behold.pictures/eyJ1IjoianFJUDExRzR4WlRBMTBTNWRmcTRDbXBHSUV4MSIsImYiOiI3ZEV6RXQ2YmRPbFJKUVhWeWFrUCIsInAiOiIxODQ1NjE2Njc1MDEyNzU1MyIsImgiOiIxNndkdzZuIn0.jpg?class=squareMedium"
        }
      }
    },
    {
      id: "18077202944751572",
      permalink: "https://www.instagram.com/p/Df0bXiYo_sV/",
      mediaType: "CAROUSEL_ALBUM",
      mediaUrl: "https://hop.behold.pictures/eyJ1IjoianFJUDExRzR4WlRBMTBTNWRmcTRDbXBHSUV4MSIsImYiOiI3ZEV6RXQ2YmRPbFJKUVhWeWFrUCIsInAiOiIxODA3NzIwMjk0NDc1MTU3MiIsImgiOiI0MjYzZ2YifQ.jpg?class=squareMedium",
      prunedCaption: "Comer bem também é aprender! Entender o papel de cada alimento é o primeiro passo para montar refeições mais equilibradas no dia a dia 🥗🧡",
      likeCount: 16,
      commentsCount: 11,
      sizes: {
        medium: {
          mediaUrl: "https://hop.behold.pictures/eyJ1IjoianFJUDExRzR4WlRBMTBTNWRmcTRDbXBHSUV4MSIsImYiOiI3ZEV6RXQ2YmRPbFJKUVhWeWFrUCIsInAiOiIxODA3NzIwMjk0NDc1MTU3MiIsImgiOiI0MjYzZ2YifQ.jpg?class=squareMedium"
        }
      }
    },
    {
      id: "18223392550356633",
      permalink: "https://www.instagram.com/p/Dfs672CI4Z2/",
      mediaType: "CAROUSEL_ALBUM",
      mediaUrl: "https://hop.behold.pictures/eyJ1IjoianFJUDExRzR4WlRBMTBTNWRmcTRDbXBHSUV4MSIsImYiOiI3ZEV6RXQ2YmRPbFJKUVhWeWFrUCIsInAiOiIxODIyMzM5MjU1MDM1NjYzMyIsImgiOiJrcWNoY2UifQ.jpg?class=squareMedium",
      prunedCaption: "Existem outras fontes de ferro que podem fazer parte da sua alimentação. Uma dica importante é combinar fontes de ferro com vitamina C! 🍓",
      likeCount: 13,
      commentsCount: 8,
      sizes: {
        medium: {
          mediaUrl: "https://hop.behold.pictures/eyJ1IjoianFJUDExRzR4WlRBMTBTNWRmcTRDbXBHSUV4MSIsImYiOiI3ZEV6RXQ2YmRPbFJKUVhWeWFrUCIsInAiOiIxODIyMzM5MjU1MDM1NjYzMyIsImgiOiJrcWNoY2UifQ.jpg?class=squareMedium"
        }
      }
    },
    {
      id: "18114938258463763",
      permalink: "https://www.instagram.com/p/DfiBrT_oUnZ/",
      mediaType: "IMAGE",
      mediaUrl: "https://hop.behold.pictures/eyJ1IjoianFJUDExRzR4WlRBMTBTNWRmcTRDbXBHSUV4MSIsImYiOiI3ZEV6RXQ2YmRPbFJKUVhWeWFrUCIsInAiOiIxODExNDkzODI1ODQ2Mzc2MyIsImgiOiJ5cHB3MjkifQ.jpg?class=squareMedium",
      prunedCaption: "A relação com a comida não começa no prato. Ela também é construída pelas nossas emoções, experiências e afeto 💌",
      likeCount: 18,
      commentsCount: 4,
      sizes: {
        medium: {
          mediaUrl: "https://hop.behold.pictures/eyJ1IjoianFJUDExRzR4WlRBMTBTNWRmcTRDbXBHSUV4MSIsImYiOiI3ZEV6RXQ2YmRPbFJKUVhWeWFrUCIsInAiOiIxODExNDkzODI1ODQ2Mzc2MyIsImgiOiJ5cHB3MjkifQ.jpg?class=squareMedium"
        }
      }
    },
    {
      id: "18115980842034346",
      permalink: "https://www.instagram.com/reel/DfUz_9FobxD/",
      mediaType: "VIDEO",
      mediaUrl: "https://hop.behold.pictures/eyJ1IjoianFJUDExRzR4WlRBMTBTNWRmcTRDbXBHSUV4MSIsImYiOiI3ZEV6RXQ2YmRPbFJKUVhWeWFrUCIsInAiOiIxODExNTk4MDg0MjAzNDM0NiIsImgiOiIxZ2txYzhnIn0.jpg?class=squareMedium",
      prunedCaption: "Nutri também vai à cafeteria, come coisas gostosas e aproveita a vida. Afinal, comer saudável não é deixar de viver! ☕🤎",
      likeCount: 17,
      commentsCount: 13,
      sizes: {
        medium: {
          mediaUrl: "https://hop.behold.pictures/eyJ1IjoianFJUDExRzR4WlRBMTBTNWRmcTRDbXBHSUV4MSIsImYiOiI3ZEV6RXQ2YmRPbFJKUVhWeWFrUCIsInAiOiIxODExNTk4MDg0MjAzNDM0NiIsImgiOiIxZ2txYzhnIn0.jpg?class=squareMedium"
        }
      }
    }
  ]
}

export const InstagramSection: React.FC = () => {
  const [data, setData] = useState<BeholdFeedData>(FALLBACK_DATA)

  useEffect(() => {
    // Tenta atualizar em tempo real a partir da API do Behold
    fetch(BEHOLD_FEED_URL)
      .then((res) => {
        if (!res.ok) throw new Error('Falha ao carregar feed do Instagram')
        return res.json()
      })
      .then((feed: BeholdFeedData) => {
        if (feed && feed.posts && feed.posts.length > 0) {
          setData(feed)
        }
      })
      .catch(() => {
        // Mantém fallback seguro sem quebrar o site
      })
  }, [])

  const postsExibidos = data.posts.slice(0, 6)

  return (
    <section id="instagram" className="pt-20 sm:pt-24 pb-8 sm:pb-12 bg-brand-creme relative overflow-hidden">
      {/* Adesivo Decorativo Sutil de Fundo */}
      <div className="absolute -top-12 -left-12 w-48 h-48 opacity-15 pointer-events-none select-none -rotate-12">
        <img
          src="/assets/v2/stickers/adesivo_3.png"
          alt=""
          className="w-full h-full object-contain"
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Título Editorial da Seção */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-goiaba/20 text-brand-couve text-xs font-bold tracking-widest uppercase mb-3">
            <InstagramIcon size={16} className="text-brand-mexerica" />
            <span>Rotina & Conteúdo Real</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-editorial-serif text-brand-couve">
            Acompanhe os bastidores{' '}
            <span className="font-editorial-italic text-brand-mexerica">
              no Instagram
            </span>
          </h2>
          <p className="text-sm sm:text-base text-brand-couve/75 mt-3 font-normal max-w-xl mx-auto">
            Receitas práticas, ciência descomplicada e reflexões sobre uma relação mais leve e afetiva com a comida.
          </p>
        </div>

        {/* CONTAINER DO FEED DO INSTAGRAM */}
        <div className="relative">
          {/* CARD CONTAINER PRINCIPAL DO FEED */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-brand-aveia/60 rounded-3xl p-6 sm:p-8 md:p-10 border border-brand-couve/15 shadow-xl relative z-10 backdrop-blur-xs"
          >
            {/* Header Estilo Perfil do Instagram Oficial */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pb-8 border-b border-brand-couve/10 mb-8">
              <div className="flex items-center gap-4">
                <div className="relative">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full p-[2.5px] bg-gradient-to-tr from-brand-carambola via-brand-mexerica to-brand-goiaba shadow-md">
                    <img
                      src={data.profilePictureUrl || '/assets/v2/photos/ana_15.png'}
                      alt="Ana Luiza Ribeiro"
                      className="w-full h-full rounded-full object-cover border-2 border-white"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-lg sm:text-xl font-bold text-brand-couve tracking-tight">
                      aluizanutri
                    </h3>
                    <span className="w-2 h-2 rounded-full bg-brand-mexerica" />
                  </div>
                  <p className="text-xs sm:text-sm text-brand-couve/80 font-normal mt-0.5">
                    Ana Luiza Ribeiro • Nutricionista Clínica
                  </p>
                  <p className="text-xs text-brand-couve/70 font-light mt-1 hidden sm:block whitespace-pre-line">
                    Aprendiz da nutrição e da vida que ela alimenta 🍒
                  </p>
                </div>
              </div>

              {/* Botão Oficial Seguir no Instagram com Microinteração */}
              <motion.a
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.96 }}
                href={INSTAGRAM_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-brand-couve text-white hover:bg-brand-oliva font-bold text-xs uppercase tracking-wider transition-colors shadow-md hover:shadow-xl shrink-0"
              >
                <InstagramIcon size={16} className="text-brand-goiaba" />
                <span>Seguir no Instagram</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-70" />
              </motion.a>
            </div>

            {/* Grid 3x2 das Fotos em Tempo Real */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-5">
              {postsExibidos.map((post) => {
                const fotoUrl =
                  post.sizes?.medium?.mediaUrl ||
                  post.sizes?.large?.mediaUrl ||
                  post.mediaUrl ||
                  post.thumbnailUrl

                return (
                  <motion.a
                    key={post.id}
                    href={post.permalink}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -4 }}
                    className="group relative aspect-square rounded-2xl overflow-hidden bg-brand-aveia shadow-xs border border-brand-couve/10 block"
                  >
                    <img
                      src={fotoUrl}
                      alt={post.prunedCaption || 'Post de Ana Luiza Nutricionista'}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-108"
                      loading="lazy"
                    />

                    {/* Overlay Escuro com Curtidas e Comentários no Hover */}
                    <div className="absolute inset-0 bg-brand-couve/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-4 text-white">
                      <div className="flex items-center justify-end">
                        <span className="p-1.5 rounded-full bg-white/20 backdrop-blur-xs">
                          <InstagramIcon size={14} className="text-white" />
                        </span>
                      </div>

                      <div>
                        {post.prunedCaption && (
                          <p className="text-xs line-clamp-2 text-white/95 font-normal mb-3 leading-snug">
                            {post.prunedCaption}
                          </p>
                        )}
                        <div className="flex items-center gap-4 text-xs font-semibold text-brand-aveia">
                          {post.likeCount !== undefined && (
                            <span className="inline-flex items-center gap-1.5">
                              <Heart className="w-3.5 h-3.5 fill-brand-goiaba text-brand-goiaba" />
                              {post.likeCount}
                            </span>
                          )}
                          {post.commentsCount !== undefined && (
                            <span className="inline-flex items-center gap-1.5">
                              <MessageCircle className="w-3.5 h-3.5 fill-white text-white" />
                              {post.commentsCount}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.a>
                )
              })}
            </div>

            {/* Rodapé Interno do Card */}
            <div className="pt-6 mt-6 border-t border-brand-couve/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-brand-couve/75">
              <span className="font-medium">
                Atualizado em tempo real diretamente do @aluizanutri
              </span>
              <a
                href={INSTAGRAM_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-brand-mexerica hover:underline inline-flex items-center gap-1"
              >
                Ver todos os posts no perfil →
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
