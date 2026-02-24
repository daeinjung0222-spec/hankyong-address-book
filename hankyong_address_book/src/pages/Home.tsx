import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  Users, 
  Briefcase, 
  GraduationCap, 
  ShieldCheck, 
  Search,
  UserPlus
} from 'lucide-react';
import { ROUTE_PATHS } from '@/lib/index';
import { IMAGES } from '@/assets/images';
import { Button } from '@/components/ui/button';

const springPresets = {
  gentle: { stiffness: 300, damping: 35 },
  smooth: { stiffness: 200, damping: 40 },
};

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={IMAGES.HERO_BG_5} 
            alt="KOREATECH Networking" 
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-transparent to-background/70" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <motion.div 
            className="max-w-3xl mx-auto text-center"
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            <motion.div variants={fadeInUp} transition={springPresets.smooth}>
              <span className="inline-block py-1 px-3 mb-6 text-sm font-medium bg-primary/10 text-primary rounded-full border border-primary/20">
                한국기술교육대학교 동문 네트워크
              </span>
              <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 text-foreground">
                동문 간의 <span className="text-primary">연결</span>,
                <br />그 이상의 가치
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground mb-10 leading-relaxed">
                한기대 동문들의 현직 정보와 소중한 연락처를 체계적으로 관리하고 공유하세요. 
                석사, 박사, 학사 전 과정을 아우르는 강력한 커뮤니티 네트워킹을 지원합니다.
              </p>
            </motion.div>

            <motion.div 
              variants={fadeInUp} 
              transition={springPresets.smooth}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Button asChild size="lg" className="h-14 px-8 text-lg rounded-full shadow-lg hover:shadow-primary/20 transition-all">
                <Link to={ROUTE_PATHS.CONTACTS}>
                  주소록 바로가기 <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="h-14 px-8 text-lg rounded-full bg-background/50 backdrop-blur-sm">
                <Link to={ROUTE_PATHS.ABOUT}>
                  서비스 소개
                </Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">주요 기능 및 서비스</h2>
            <p className="text-muted-foreground">동문 주소록을 통해 제공되는 핵심 기능을 확인해보세요.</p>
          </div>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            {[ 
              {
                icon: <Search className="w-10 h-10 text-primary" />,
                title: "스마트 검색 및 필터",
                description: "성명, 과정, 학번, 조직명 등 다양한 조건으로 필요한 동문을 빠르게 찾을 수 있습니다."
              },
              {
                icon: <Briefcase className="w-10 h-10 text-primary" />,
                title: "현직 정보 공유",
                description: "조직명, 부서, 직급 정보를 통해 동문들의 전문 분야와 경력 경로를 한눈에 파악하세요."
              },
              {
                icon: <UserPlus className="w-10 h-10 text-primary" />,
                title: "자유로운 정보 기재",
                description: "관심 주제, SNS 계정, 학력/경력 등 공유하고 싶은 추가 정보를 자유롭게 기록할 수 있습니다."
              }
            ].map((feature, index) => (
              <motion.div 
                key={index} 
                variants={fadeInUp}
                className="bg-card p-8 rounded-2xl border border-border shadow-sm hover:shadow-md transition-shadow group"
              >
                <div className="mb-6 p-3 bg-primary/5 rounded-xl w-fit group-hover:bg-primary/10 transition-colors">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Stats/Highlight Section */}
      <section className="py-24 overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={springPresets.smooth}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/50 text-accent-foreground text-sm font-medium mb-6 border border-accent">
                <GraduationCap className="w-4 h-4" />
                <span>전문적인 동문 관리</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">
                학위 과정을 넘어선 <br />
                <span className="text-primary">강력한 휴먼 네트워크</span>
              </h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                한기대 석사과정 21학번부터 학사과정까지, 모든 졸업생과 재학생이 함께 만들어가는 공간입니다. 
                단순한 연락처 저장을 넘어, 기술과 지식을 공유하는 전문가 집단의 허브가 되고자 합니다.
              </p>
              
              <div className="space-y-4">
                {[ 
                  { icon: <ShieldCheck className="text-primary w-5 h-5" />, text: "안전한 개인 정보 관리 체계" },
                  { icon: <Users className="text-primary w-5 h-5" />, text: "과정별 동문 필터링 시스템" },
                  { icon: <Briefcase className="text-primary w-5 h-5" />, text: "실시간 현직 정보 업데이트 가능" }
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="bg-primary/10 p-1 rounded-full">{item.icon}</div>
                    <span className="font-medium">{item.text}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div 
              className="relative"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={springPresets.smooth}
            >
              <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl">
                <img 
                  src={IMAGES.UNIVERSITY_2} 
                  alt="Campus Life" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-8 -left-8 bg-card p-6 rounded-2xl border border-border shadow-xl hidden sm:block">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-white">
                    <Users className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">등록된 동문 수</p>
                    <p className="text-2xl font-bold">500+</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <motion.div 
            className="relative bg-primary rounded-3xl p-12 md:p-20 text-center overflow-hidden"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={springPresets.smooth}
          >
            {/* Background pattern decoration */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-32 -mt-32" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/10 rounded-full blur-3xl -ml-32 -mb-32" />
            
            <div className="relative z-10">
              <h2 className="text-3xl md:text-5xl font-bold text-primary-foreground mb-6">
                지금 바로 동문들을 확인해보세요
              </h2>
              <p className="text-primary-foreground/80 text-lg mb-10 max-w-2xl mx-auto">
                함께 공부했던 동기들의 소식을 확인하고 새로운 비즈니스 기회를 발견하세요. 
                당신의 정보도 업데이트하여 네트워크를 확장할 수 있습니다.
              </p>
              <Button asChild variant="secondary" size="lg" className="h-14 px-10 text-lg rounded-full shadow-lg">
                <Link to={ROUTE_PATHS.CONTACTS}>
                  동문 주소록 시작하기
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer Image Support */}
      <section className="pb-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-muted/20 rounded-3xl p-8">
            <img 
              src={IMAGES.PROFESSIONAL_1} 
              alt="Professional Network" 
              className="rounded-2xl h-64 w-full object-cover shadow-lg"
            />
            <div className="p-4">
              <h3 className="text-2xl font-bold mb-4">글로벌 기술 리더들의 모임</h3>
              <p className="text-muted-foreground leading-relaxed">
                한국기술교육대학교의 실사구시(實事求是) 정신을 이어받아 현장에서 활약하는 동문들이 모였습니다. 
                서로의 성장을 돕고 기술적 난제를 함께 해결하는 든든한 파트너가 되어 드립니다.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
