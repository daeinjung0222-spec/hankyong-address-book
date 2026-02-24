import React from 'react';
import { motion } from 'framer-motion';
import { 
  GraduationCap, 
  Users, 
  Network, 
  ShieldCheck, 
  ArrowRight, 
  BookOpen, 
  Briefcase 
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { ROUTE_PATHS } from '@/lib/index';
import { IMAGES } from '@/assets/images';
import { springPresets, fadeInUp, staggerContainer, staggerItem } from '@/lib/motion';

export default function About() {
  return (
    <div className="flex flex-col w-full min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={IMAGES.UNIVERSITY_3} 
            alt="KOREATECH Campus" 
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background/80 to-background" />
        </div>

        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={springPresets.gentle}
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <GraduationCap className="w-4 h-4" />
              한국기술교육대학교 동문 네트워크
            </span>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 text-foreground">
              기술로 잇는 동문의 <span className="text-primary">미래</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
              한기대 동문 주소록은 학술적 성취를 넘어 실무 현장에서 활약하는 
              모든 동문들이 서로를 찾고 연결될 수 있는 디지털 허브입니다.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link 
                to={ROUTE_PATHS.CONTACTS} 
                className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-full font-semibold hover:scale-105 transition-all shadow-lg shadow-primary/20"
              >
                동문 찾기 시작하기
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <motion.div 
              variants={fadeInUp}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border border-border">
                <img src={IMAGES.PROFESSIONAL_4} alt="Professional Networking" className="w-full aspect-video object-cover" />
              </div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary/10 rounded-full blur-3xl z-0" />
              <div className="absolute -top-6 -left-6 w-32 h-32 bg-accent/20 rounded-full blur-3xl z-0" />
            </motion.div>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="space-y-8"
            >
              <motion.div variants={staggerItem}>
                <h2 className="text-3xl font-bold mb-4">동문 네트워크의 가치</h2>
                <p className="text-muted-foreground leading-relaxed">
                  우리 대학의 졸업생들은 공학, 기술, 경영 등 다양한 산업 분야에서 중추적인 역할을 수행하고 있습니다. 
                  본 서비스는 흩어져 있는 동문들의 역량을 결집시키고, 실질적인 협력 기회를 창출하기 위해 기획되었습니다.
                </p>
              </motion.div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <motion.div variants={staggerItem} className="p-6 rounded-xl bg-background border border-border shadow-sm">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-4">
                    <Network className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold mb-2">유연한 연결</h3>
                  <p className="text-sm text-muted-foreground">과정과 학번을 넘어선 직관적인 검색 시스템 제공</p>
                </motion.div>

                <motion.div variants={staggerItem} className="p-6 rounded-xl bg-background border border-border shadow-sm">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-4">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold mb-2">신뢰 기반 정보</h3>
                  <p className="text-sm text-muted-foreground">동문 인증 및 자발적 참여를 통한 검증된 데이터 관리</p>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Target Audience Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">참여 대상 안내</h2>
            <p className="text-muted-foreground">한국기술교육대학교의 모든 구성원을 환영합니다</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div 
              whileHover={{ y: -10 }}
              className="p-8 rounded-2xl border border-border bg-card shadow-sm text-center"
            >
              <div className="w-16 h-16 rounded-full bg-accent/30 flex items-center justify-center text-primary mx-auto mb-6">
                <GraduationCap className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-3">학사 과정</h3>
              <p className="text-muted-foreground">졸업 후 각 산업 현장에서 활약 중인 동문</p>
            </motion.div>

            <motion.div 
              whileHover={{ y: -10 }}
              className="p-8 rounded-2xl border border-primary/20 bg-primary/5 shadow-md text-center"
            >
              <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center text-primary mx-auto mb-6">
                <BookOpen className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-3">석/박사 과정</h3>
              <p className="text-muted-foreground">학문적 깊이와 전문 지식을 갖춘 연구 및 기술 리더</p>
            </motion.div>

            <motion.div 
              whileHover={{ y: -10 }}
              className="p-8 rounded-2xl border border-border bg-card shadow-sm text-center"
            >
              <div className="w-16 h-16 rounded-full bg-accent/30 flex items-center justify-center text-primary mx-auto mb-6">
                <Briefcase className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-3">최고경영자 과정</h3>
              <p className="text-muted-foreground">조직을 이끄는 리더십과 경영 인사이트 공유</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="bg-primary rounded-3xl p-12 text-center text-primary-foreground relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.1),transparent)]" />
            <div className="relative z-10">
              <Users className="w-16 h-16 mx-auto mb-6 opacity-80" />
              <h2 className="text-3xl md:text-4xl font-bold mb-6">지금 바로 네트워크에 합류하세요</h2>
              <p className="text-primary-foreground/80 max-w-xl mx-auto mb-10">
                당신의 정보를 등록하고 동문들과의 접점을 넓혀보세요. 
                작은 연결이 거대한 성장의 기회가 됩니다.
              </p>
              <Link 
                to={ROUTE_PATHS.CONTACTS} 
                className="inline-flex items-center gap-2 px-10 py-4 bg-white text-primary rounded-full font-bold hover:bg-opacity-90 transition-colors"
              >
                연락처 등록 및 조회
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Branding */}
      <footer className="py-12 border-t border-border">
        <div className="container mx-auto px-4 text-center text-muted-foreground text-sm">
          <p>© 2026 한국기술교육대학교 동문 네트워크. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
