import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { ROUTE_PATHS } from "@/lib/index";
import { Layout } from "@/components/Layout";
import Home from "@/pages/Home";
import Contacts from "@/pages/Contacts";
import About from "@/pages/About";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,
      retry: 1,
    },
  },
});

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner position="top-right" closeButton richColors />
        <BrowserRouter>
          <Routes>
            <Route
              path={ROUTE_PATHS.HOME}
              element={
                <Layout>
                  <Home />
                </Layout>
              }
            />
            <Route
              path={ROUTE_PATHS.CONTACTS}
              element={
                <Layout>
                  <Contacts />
                </Layout>
              }
            />
            <Route
              path={ROUTE_PATHS.ABOUT}
              element={
                <Layout>
                  <About />
                </Layout>
              }
            />
            <Route
              path="*"
              element={
                <Layout>
                  <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
                    <h1 className="text-4xl font-bold text-primary mb-4">404</h1>
                    <p className="text-xl text-muted-foreground mb-8">
                      요청하신 페이지를 찾을 수 없습니다.
                    </p>
                    <a
                      href={ROUTE_PATHS.HOME}
                      className="px-6 py-2 bg-primary text-primary-foreground rounded-md hover:opacity-90 transition-opacity"
                    >
                      홈으로 돌아가기
                    </a>
                  </div>
                </Layout>
              }
            />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
