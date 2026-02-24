import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Save, X } from 'lucide-react';
import { Contact, ContactFormData, COURSE_OPTIONS } from '@/lib/index';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';

const formSchema = z.object({
  name: z.string().min(1, '성명을 입력해주세요.'),
  course: z.string().min(1, '과정을 선택해주세요.'),
  organization: z.string().min(1, '조직명을 입력해주세요.'),
  department: z.string().min(1, '부서명을 입력해주세요.'),
  position: z.string().min(1, '직급(직책)을 입력해주세요.'),
  otherInfo: z.string().optional(),
});

interface ContactFormProps {
  contact?: Contact;
  onSubmit: (data: ContactFormData) => void;
  onCancel: () => void;
}

export function ContactForm({ contact, onSubmit, onCancel }: ContactFormProps) {
  const form = useForm<ContactFormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: contact?.name || '',
      course: contact?.course || '',
      organization: contact?.organization || '',
      department: contact?.department || '',
      position: contact?.position || '',
      otherInfo: contact?.otherInfo || '',
    },
  });

  const handleSubmit = (values: ContactFormData) => {
    onSubmit(values);
  };

  return (
    <Card className="w-full max-w-2xl mx-auto border-border shadow-lg">
      <CardHeader className="bg-muted/30 border-b">
        <CardTitle className="text-xl font-bold flex items-center gap-2">
          {contact ? '연락처 수정' : '새 연락처 추가'}
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-6">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>성명 (필수)</FormLabel>
                    <FormControl>
                      <Input placeholder="이름을 입력하세요" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="course"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>한기대 과정 (필수)</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="과정 선택" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {COURSE_OPTIONS.map((option) => (
                          <SelectItem key={option} value={option}>
                            {option}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="space-y-4 pt-2">
              <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
                현직 정보 (필수)
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <FormField
                  control={form.control}
                  name="organization"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>조직명</FormLabel>
                      <FormControl>
                        <Input placeholder="회사/기관명" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="department"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>부서명</FormLabel>
                      <FormControl>
                        <Input placeholder="부서명" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="position"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>직급(직책)</FormLabel>
                      <FormControl>
                        <Input placeholder="직급" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>

            <FormField
              control={form.control}
              name="otherInfo"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>기타 공유 가능한 사항 (선택)</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="생년, SNS계정, 학력/경력, 관심분야 등을 자유롭게 입력하세요."
                      className="min-h-[120px] resize-none"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="flex justify-end gap-3 pt-4 border-t">
              <Button
                type="button"
                variant="outline"
                onClick={onCancel}
                className="flex items-center gap-2"
              >
                <X className="w-4 h-4" />
                취소
              </Button>
              <Button type="submit" className="flex items-center gap-2 bg-primary">
                <Save className="w-4 h-4" />
                저장하기
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
