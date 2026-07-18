import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from 'react'

export type Language = 'en' | 'ar'

// ─── Dictionary ──────────────────────────────────────────────────────────────

const TRANSLATIONS: Record<Language, Record<string, string>> = {
  en: {
    // Common
    appName: 'FilterPro',
    save: 'Save',
    edit: 'Edit',
    delete: 'Delete',
    cancel: 'Cancel',
    confirm: 'Confirm',
    search: 'Search...',
    status: 'Status',
    loading: 'Loading...',
    notes: 'Notes',
    address: 'Address',
    phone: 'Phone',
    date: 'Date',
    name: 'Name',
    active: 'Active',
    overdue: 'Overdue',
    upcoming: 'Upcoming',
    dueToday: 'Due Today',
    all: 'All',
    category: 'Category',

    // Nav
    dashboard: 'Dashboard',
    customers: 'Customers',
    templates: 'Templates',
    settings: 'Settings',

    // Dashboard
    goodMorning: 'Good morning',
    goodAfternoon: 'Good afternoon',
    goodEvening: 'Good evening',
    welcomeMessage: 'Welcome! Add your first customer to get started.',
    scheduleTodayZero: 'You have no maintenance scheduled today.',
    scheduleTodaySingle: 'You have 1 maintenance scheduled today.',
    scheduleTodayPlural: 'You have {count} maintenances scheduled today.',
    totalCustomers: 'Total Customers',
    upcoming7d: 'Upcoming (7d)',
    recentCustomers: 'Recent Customers',
    noRecent: 'No recent customers.',
    addCustomer: 'Add Customer',

    // Customers
    customersTitle: 'Customers',
    addCustomerTitle: 'Add Customer',
    editCustomerTitle: 'Edit Customer',
    allStatuses: 'All Statuses',
    sortByDate: 'Next Maintenance',
    sortByName: 'Alphabetical',
    sortByCreated: 'Date Created',
    phonePlaceholder: 'e.g. 01012345678',
    addressPlaceholder: 'e.g. 15 Tahrir St, Cairo',
    serviceCategory: 'Service Category',
    waterFilter: 'Water Filter',
    ac: 'Air Conditioner',
    custom: 'Custom Service',
    customCategoryLabel: 'Custom Category Description',
    customCategoryPlaceholder: 'e.g. Washing Machine',
    installationDate: 'Installation Date',
    intervalLabel: 'Maintenance Interval (Months)',
    monthsCountSingle: '1 Month',
    monthsCountPlural: '{count} Months',
    templateLabel: 'Checklist Template',
    selectTemplate: 'Select a template',
    noTemplate: 'No template (Manual completion only)',
    detailTitle: 'Customer Details',
    contactLocation: 'Contact & Location',
    serviceSchedule: 'Service Schedule',
    installation: 'Installation',
    every: 'Every',
    nextMaintenance: 'Next Maintenance',
    historyTitle: 'Maintenance History',
    noHistory: 'No maintenance history recorded yet.',
    markComplete: 'Mark Maintenance Complete',
    completeMaintenanceTitle: 'Complete Maintenance',
    completionDate: 'Completion Date',
    checklistItems: 'Checklist Items',
    noItemsLinked: 'No checklist template is linked to this customer.',
    notesPlaceholder: 'e.g. Cleaned filters, replaced Stage 1 filter...',
    deleteCustomerConfirmTitle: 'Delete Customer',
    deleteCustomerConfirmMsg: 'This will permanently delete {name} and all their maintenance records. This cannot be undone.',

    // Templates
    templatesTitle: 'Templates',
    addTemplateTitle: 'Add Template',
    editTemplateTitle: 'Edit Template',
    templateName: 'Template Name',
    templateNamePlaceholder: 'e.g. 5-Stage Filter',
    descriptionPlaceholder: 'e.g. Standard 5-stage filter maintenance checklist',
    addChecklistItem: 'Add Checklist Item',
    itemLabelPlaceholder: 'e.g. Replace Stage 1',
    duplicate: 'Duplicate',
    noTemplates: 'No templates created yet.',

    // Settings
    settingsTitle: 'Settings',
    themeDesign: 'Theme & Design',
    darkMode: 'Dark Mode',
    language: 'Language',
    enableNotifications: 'Enable Notifications',
    reminderTime: 'Reminder Time',
    notificationOffset: 'Notification Offset',
    dbMaintenance: 'Database Maintenance',
    resetData: 'Reset to Sample Data',
    wipeData: 'Wipe All Records',
    wipeConfirmTitle: 'Wipe Database?',
    wipeConfirmMsg: 'This will permanently delete all customers, checklist templates, and maintenance records history. This action is irreversible!',
    seedConfirmTitle: 'Reset & Seed Database?',
    seedConfirmMsg: 'This will wipe your current database completely and insert fresh default templates and customer records. Any changes you made will be lost.',
    onDueDate: 'On the due date',
    dayBefore: '1 day before due date',
    daysBefore: '{count} days before due date',
    weekBefore: '1 week before due date',
  },
  ar: {
    // Common
    appName: 'فلتر برو',
    save: 'حفظ',
    edit: 'تعديل',
    delete: 'حذف',
    cancel: 'إلغاء',
    confirm: 'تأكيد',
    search: 'بحث...',
    status: 'الحالة',
    loading: 'جاري التحميل...',
    notes: 'ملاحظات',
    address: 'العنوان',
    phone: 'رقم الهاتف',
    date: 'التاريخ',
    name: 'الاسم',
    active: 'نشط',
    overdue: 'متأخر',
    upcoming: 'قادم',
    dueToday: 'مستحق اليوم',
    all: 'الكل',
    category: 'القسم',

    // Nav
    dashboard: 'الرئيسية',
    customers: 'العملاء',
    templates: 'النماذج',
    settings: 'الإعدادات',

    // Dashboard
    goodMorning: 'صباح الخير',
    goodAfternoon: 'مساء الخير',
    goodEvening: 'مساء الخير',
    welcomeMessage: 'مرحباً بك! أضف عميلك الأول للبدء.',
    scheduleTodayZero: 'ليس لديك أي صيانة مجدولة اليوم.',
    scheduleTodaySingle: 'لديك صيانة واحدة مجدولة اليوم.',
    scheduleTodayPlural: 'لديك {count} عمليات صيانة مجدولة اليوم.',
    totalCustomers: 'إجمالي العملاء',
    upcoming7d: 'قادم (7 أيام)',
    recentCustomers: 'العملاء الجدد',
    noRecent: 'لا يوجد عملاء مضافين حديثاً.',
    addCustomer: 'إضافة عميل',

    // Customers
    customersTitle: 'العملاء',
    addCustomerTitle: 'إضافة عميل جديد',
    editCustomerTitle: 'تعديل بيانات العميل',
    allStatuses: 'كل الحالات',
    sortByDate: 'الصيانة القادمة',
    sortByName: 'أبجدياً',
    sortByCreated: 'تاريخ الإضافة',
    phonePlaceholder: 'مثال: 01012345678',
    addressPlaceholder: 'مثال: 15 شارع التحرير، القاهرة',
    serviceCategory: 'نوع الخدمة',
    waterFilter: 'فلتر مياه',
    ac: 'تكييف هواء',
    custom: 'خدمة مخصصة',
    customCategoryLabel: 'وصف الخدمة المخصصة',
    customCategoryPlaceholder: 'مثال: غسالة ملابس',
    installationDate: 'تاريخ التركيب',
    intervalLabel: 'فحص الصيانة كل (شهور)',
    monthsCountSingle: 'شهر واحد',
    monthsCountPlural: '{count} شهور',
    templateLabel: 'نموذج قائمة الفحص',
    selectTemplate: 'اختر نموذجاً',
    noTemplate: 'بدون نموذج (إكمال يدوي فقط)',
    detailTitle: 'تفاصيل العميل',
    contactLocation: 'الاتصال والعنوان',
    serviceSchedule: 'جدول الخدمة',
    installation: 'تاريخ التركيب',
    every: 'كل',
    nextMaintenance: 'الصيانة القادمة',
    historyTitle: 'سجل عمليات الصيانة',
    noHistory: 'لا يوجد سجل صيانة لهذا العميل حتى الآن.',
    markComplete: 'إكمال الصيانة وتحديث الموعد',
    completeMaintenanceTitle: 'إكمال عملية صيانة',
    completionDate: 'تاريخ الإكمال',
    checklistItems: 'بنود قائمة الفحص',
    noItemsLinked: 'لا يوجد نموذج فحص مرتبط بهذا العميل.',
    notesPlaceholder: 'مثال: تم تغيير فلتر المرحلة الأولى، والضغط طبيعي...',
    deleteCustomerConfirmTitle: 'حذف العميل',
    deleteCustomerConfirmMsg: 'سيتم حذف العميل {name} وجميع سجلات صيانته نهائياً. لا يمكن التراجع عن هذا الإجراء!',

    // Templates
    templatesTitle: 'نماذج الفحص',
    addTemplateTitle: 'إضافة نموذج جديد',
    editTemplateTitle: 'تعديل النموذج',
    templateName: 'اسم النموذج',
    templateNamePlaceholder: 'مثال: فلتر 5 مراحل',
    descriptionPlaceholder: 'مثال: قائمة فحص صيانة فلتر 5 مراحل قياسي',
    addChecklistItem: 'إضافة بند جديد لقائمة الفحص',
    itemLabelPlaceholder: 'مثال: تغيير المرحلة الأولى',
    duplicate: 'تكرار النموذج',
    noTemplates: 'لم يتم إنشاء أي نماذج حتى الآن.',

    // Settings
    settingsTitle: 'الإعدادات',
    themeDesign: 'المظهر والتصميم',
    darkMode: 'الوضع الداكن',
    language: 'اللغة',
    enableNotifications: 'تفعيل التذكير بالإشعارات',
    reminderTime: 'وقت التذكير اليومي',
    notificationOffset: 'موعد إرسال التذكير',
    dbMaintenance: 'صيانة قاعدة البيانات',
    resetData: 'إعادة التعيين لبيانات تجريبية',
    wipeData: 'مسح جميع البيانات',
    wipeConfirmTitle: 'مسح قاعدة البيانات؟',
    wipeConfirmMsg: 'سيتم مسح كافة العملاء، ونماذج الفحص، وسجلات الصيانة نهائياً. لا يمكن التراجع عن هذا الإجراء!',
    seedConfirmTitle: 'إعادة تعيين وتغذية البيانات؟',
    seedConfirmMsg: 'سيتم مسح بياناتك الحالية بالكامل وإدخال نماذج وعملاء تجريبيين. ستفقد أي تغييرات قمت بها.',
    onDueDate: 'في نفس اليوم المستحق',
    dayBefore: 'قبل الموعد بيوم واحد',
    daysBefore: 'قبل الموعد بـ {count} أيام',
    weekBefore: 'قبل الموعد بأسبوع واحد',
  },
}

// ─── Context ─────────────────────────────────────────────────────────────────

interface LanguageContextValue {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string, replacements?: Record<string, string | number>) => string
  isRtl: boolean
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

// ─── Provider ─────────────────────────────────────────────────────────────────

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    try {
      const stored = localStorage.getItem('filterpro_language')
      return (stored as Language | null) ?? 'en'
    } catch {
      return 'en'
    }
  })

  // Apply RTL direction and language attributes on HTML tag
  useEffect(() => {
    const root = document.documentElement
    root.setAttribute('lang', language)
    root.setAttribute('dir', language === 'ar' ? 'rtl' : 'ltr')
  }, [language])

  const setLanguage = (lang: Language) => {
    setLanguageState(lang)
    try {
      localStorage.setItem('filterpro_language', lang)
    } catch {
      // Offline fallback
    }
  }

  const t = (key: string, replacements?: Record<string, string | number>): string => {
    const translation = TRANSLATIONS[language][key] ?? key
    if (!replacements) return translation

    let result = translation
    Object.entries(replacements).forEach(([k, v]) => {
      result = result.replace(new RegExp(`{${k}}`, 'g'), String(v))
    })
    return result
  }

  const isRtl = language === 'ar'

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, isRtl }}>
      {children}
    </LanguageContext.Provider>
  )
}

// ─── Hook ─────────────────────────────────────────────────────────────────────

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext)
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return ctx
}
