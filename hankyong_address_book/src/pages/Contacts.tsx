import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Users, SearchX } from 'lucide-react';
import { Contact, ContactFormData } from '@/lib/index';
import { useContacts } from '@/hooks/useContacts';
import { ContactCard } from '@/components/ContactCard';
import { ContactForm } from '@/components/ContactForm';
import { SearchAndFilter } from '@/components/SearchAndFilter';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { springPresets, fadeInUp, staggerContainer, staggerItem } from '@/lib/motion';

export default function Contacts() {
  const {
    filteredContacts,
    searchQuery,
    selectedCourse,
    setSearchQuery,
    setSelectedCourse,
    addContact,
    updateContact,
    deleteContact,
    resetFilters,
  } = useContacts();

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingContact, setEditingContact] = useState<Contact | undefined>(undefined);

  const handleOpenAddForm = () => {
    setEditingContact(undefined);
    setIsFormOpen(true);
  };

  const handleOpenEditForm = (contact: Contact) => {
    setEditingContact(contact);
    setIsFormOpen(true);
  };

  const handleFormSubmit = (data: ContactFormData) => {
    if (editingContact) {
      updateContact(editingContact.id, data);
    } else {
      addContact(data);
    }
    setIsFormOpen(false);
  };

  const handleCancel = () => {
    setIsFormOpen(false);
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header Section */}
      <section className="bg-card border-b border-border sticky top-0 z-10 backdrop-blur-md bg-card/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-foreground flex items-center gap-2">
                <Users className="w-6 h-6 text-primary" />
                동문 주소록
              </h1>
              <p className="text-sm text-muted-foreground mt-1">
                한기대 동문들의 네트워크를 확인하고 연락처를 관리하세요.
              </p>
            </div>
            <Button 
              onClick={handleOpenAddForm}
              className="shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              <Plus className="w-4 h-4 mr-2" />
              연락처 추가
            </Button>
          </div>

          <div className="mt-6">
            <SearchAndFilter
              searchQuery={searchQuery}
              selectedCourse={selectedCourse}
              onSearch={setSearchQuery}
              onFilter={setSelectedCourse}
            />
          </div>
        </div>
      </section>

      {/* Content Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <AnimatePresence mode="wait">
          {filteredContacts.length > 0 ? (
            <motion.div
              key="grid"
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filteredContacts.map((contact) => (
                <motion.div key={contact.id} variants={staggerItem}>
                  <ContactCard
                    contact={contact}
                    onEdit={handleOpenEditForm}
                    onDelete={deleteContact}
                  />
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              variants={fadeInUp}
              initial="initial"
              animate="animate"
              className="flex flex-col items-center justify-center py-20 text-center"
            >
              <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mb-4">
                <SearchX className="w-10 h-10 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-semibold text-foreground">검색 결과가 없습니다</h3>
              <p className="text-muted-foreground max-w-xs mt-2">
                다른 검색어를 입력하거나 필터 설정을 변경해보세요.
              </p>
              <Button
                variant="outline"
                className="mt-6"
                onClick={resetFilters}
              >
                필터 초기화
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Add/Edit Modal */}
      <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
        <DialogContent className="sm:max-w-[500px] overflow-hidden p-0 rounded-2xl border-none shadow-2xl">
          <DialogHeader className="p-6 pb-0">
            <DialogTitle className="text-2xl font-bold">
              {editingContact ? '정보 수정' : '신규 연락처 등록'}
            </DialogTitle>
            <DialogDescription>
              한기대 동문 네트워크를 위해 정확한 정보를 입력해 주세요.
            </DialogDescription>
          </DialogHeader>
          <div className="p-6">
            <ContactForm
              contact={editingContact}
              onSubmit={handleFormSubmit}
              onCancel={handleCancel}
            />
          </div>
        </DialogContent>
      </Dialog>

      {/* Bottom Counter (Floating) */}
      <div className="fixed bottom-6 right-6 hidden md:block">
        <div className="bg-primary text-primary-foreground px-4 py-2 rounded-full shadow-xl text-sm font-medium border border-white/10 backdrop-blur-sm">
          총 {filteredContacts.length}명의 동문
        </div>
      </div>
    </div>
  );
}
