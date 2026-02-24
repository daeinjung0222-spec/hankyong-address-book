import { useState, useMemo, useCallback } from 'react';
import { Contact, ContactFormData } from '@/lib/index';
import { sampleContacts } from '@/data/index';

/**
 * 한기대 동문 주소록 연락처 관리를 위한 커스텀 훅
 * 연락처 목록의 상태 관리, 검색, 필터링, 추가, 수정, 삭제 기능을 제공합니다.
 */
export const useContacts = () => {
  // 전체 연락처 상태 관리 (초기값은 샘플 데이터)
  const [contacts, setContacts] = useState<Contact[]>(sampleContacts);
  
  // 검색 및 필터링 상태
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCourse, setSelectedCourse] = useState('all');

  /**
   * 검색어와 선택된 과정에 따라 필터링된 연락처 목록을 반환합니다.
   * 성능 최적화를 위해 useMemo를 사용하며, 최신순(createdAt)으로 정렬합니다.
   */
  const filteredContacts = useMemo(() => {
    return contacts
      .filter((contact) => {
        const searchLower = searchQuery.toLowerCase().trim();
        
        // 검색 조건: 성명, 조직명, 부서명, 직급, 기타 정보 포함 여부
        const matchesSearch = 
          searchLower === '' ||
          contact.name.toLowerCase().includes(searchLower) ||
          contact.organization.toLowerCase().includes(searchLower) ||
          contact.department.toLowerCase().includes(searchLower) ||
          contact.position.toLowerCase().includes(searchLower) ||
          (contact.otherInfo?.toLowerCase().includes(searchLower) ?? false);

        // 필터 조건: 선택된 과정 (all이면 전체)
        const matchesCourse = selectedCourse === 'all' || contact.course === selectedCourse;

        return matchesSearch && matchesCourse;
      })
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }, [contacts, searchQuery, selectedCourse]);

  /**
   * 새로운 연락처를 추가합니다.
   */
  const addContact = useCallback((formData: ContactFormData) => {
    const newContact: Contact = {
      ...formData,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    };
    
    setContacts((prev) => [newContact, ...prev]);
  }, []);

  /**
   * 기존 연락처 정보를 수정합니다.
   */
  const updateContact = useCallback((id: string, formData: ContactFormData) => {
    setContacts((prev) =>
      prev.map((contact) =>
        contact.id === id 
          ? { ...contact, ...formData } 
          : contact
      )
    );
  }, []);

  /**
   * 특정 ID의 연락처를 삭제합니다.
   */
  const deleteContact = useCallback((id: string) => {
    setContacts((prev) => prev.filter((contact) => contact.id !== id));
  }, []);

  /**
   * 검색어와 필터를 초기화합니다.
   */
  const resetFilters = useCallback(() => {
    setSearchQuery('');
    setSelectedCourse('all');
  }, []);

  return {
    // 상태
    contacts,
    filteredContacts,
    searchQuery,
    selectedCourse,
    
    // 상태 업데이트 함수
    setSearchQuery,
    setSelectedCourse,
    resetFilters,
    
    // CRUD 액션
    addContact,
    updateContact,
    deleteContact,
  };
};