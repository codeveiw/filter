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
    notificationsTitle: 'Notifications',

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
    linkedTemplate: 'Linked Template',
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


    // Form sections
    personalInfo: 'Personal Information',
    fullName: 'Full Name',
    namePlaceholder: 'e.g. Ahmed Mohamed',
    phoneNumber: 'Phone Number',
    serviceDetails: 'Service Details',
    selectCategory: 'Select a category',
    customServiceName: 'Custom Service Name',
    customServicePlaceholder: 'e.g. Water Softener',
    installationHelperText: 'The date the equipment was installed',
    maintenanceInterval: 'Maintenance Interval',
    selectInterval: 'Select interval',
    intervalHelperText: 'How often this customer needs service',
    maintenanceChecklist: 'Maintenance Checklist Template',
    noTemplateOption: 'No template (checklist-free)',
    checklistHelperText: 'Link a template to auto-populate checklist items during visits',
    noTemplatesAvailable: 'No templates available for this category. Create one in the Templates tab.',
    additionalNotes: 'Additional Notes',
    notesFormPlaceholder: 'e.g. 5-stage RO system, customer prefers morning visits…',
    notesHelperText: 'Optional notes about the customer or equipment',
    saveCustomer: 'Save Customer',
    saveChanges: 'Save Changes',
    saveRecord: 'Save Record',
    templateDefaultInterval: 'Default interval from template:',
    templateCategory: 'Template Category',
    templateName: 'Template Name',
    templateNamePlaceholder: 'e.g. 7 Stage Filter',
    stageIcon: 'Stage Icon',
    stageIconPlaceholder: 'e.g. filter_alt',
    stageColor: 'Stage Color',
    stageColorPlaceholder: 'e.g. blue',
    replacementInterval: 'Replacement Interval (Months)',
    defaultCost: 'Default Cost',
    defaultPrice: 'Default Selling Price',
    estimatedTime: 'Estimated Time',
    editCustomerBtn: 'Edit Customer',
    deleteCustomerBtn: 'Delete Customer',

    // Detail page
    customerNotFound: 'Customer Not Found',
    customerNotFoundMsg: 'This customer may have been deleted.',
    pageNotFound: 'Page Not Found',
    pageNotFoundDesc: "The page you're looking for doesn't exist or has been moved.",
    goToDashboard: 'Go to Dashboard',
    backToCustomers: 'Back to Customers',
    maintenanceEvery: 'Maintenance Every',
    months: 'Month(s)',
    seeAll: 'See all',
    noCustomersYet: 'No Customers Yet',
    addFirstCustomer: 'Add your first customer with the + button below.',
    next: 'Next',

    // Customers page
    searchPlaceholder: 'Search by name or phone…',
    noMatchingCustomers: 'No matching customers',
    tryAdjusting: 'Try adjusting your search or filters.',
    resetFilters: 'Reset Filters',
    customerCount: '{count} customer(s)',
    noCustomersFound: 'No customers found',
    daysOverdue: '{count}d overdue',
    inDays: 'In {count} days',
    dueTodayLabel: 'Due today!',
    nextService: 'Next service',
    details: 'Details',
    filterAndSort: 'Filter & Sort',
    filterByStatus: 'Filter by Status',
    sortBy: 'Sort by',
    ascending: 'Ascending ↑',
    descending: 'Descending ↓',
    apply: 'Apply',
    allCustomers: 'All Customers',
    upcoming7Days: 'Upcoming (7 days)',
    nameAz: 'Name (A–Z)',
    dateAdded: 'Date Added',

    // History & Checklist
    tasksCompleted: '{checked} of {total} tasks completed',
    checklistTasks: 'Checklist Tasks',
    serviceNotes: 'Service Notes',
    serviceNotesOptional: 'Service Notes (Optional)',
    deleteRecord: 'Delete Record',
    deleteRecordMsg: 'Are you sure you want to delete this maintenance history record? This will permanently remove the log.',
    addChecklistItem: 'Add a checklist item…',
    noChecklistItems: 'No items added yet. Type above to add.',
    checkItem: 'Mark complete',
    uncheckItem: 'Mark incomplete',
    itemEnabled: 'Candle',
    itemDisabled: 'None',
    maintenanceAmount: 'Service Amount / Cost (Optional)',
    amountPlaceholder: 'e.g. 150',
    totalRevenue: 'Total Revenue',
    currency: 'EGP',

    // Dashboard extras
    needService: 'Need service',
    thisWeek: 'This week',
    needAttention: 'Need attention',
    loadingDashboard: 'Loading dashboard…',
    loadingCustomers: 'Loading customers…',
    loadingTemplates: 'Loading templates…',
    
    // Notifications
    notificationsCaughtUp: "You're all caught up!",
    noNotifications: "No customers need maintenance right now.",

    // Settings
    settingsTitle: 'Settings',
    themeDesign: 'Theme & Design',
    darkMode: 'Dark Mode',
    language: 'Language',
    enableNotifications: 'Enable Notifications',
    notificationsDesc: 'Alert me when filters need service',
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
    bothDays: 'Both 2 days before & on due date',
    toggleDarkModeDesc: 'Toggle dark styling override',
    chooseLanguageDesc: 'Choose app interface language',
    dbClearedToast: 'All database records cleared!',
    dbResetToast: 'Database reset with sample records!',
    
    // Backup & Restore
    backupRestore: 'Backup & Restore',
    exportBackup: 'Export Backup',
    exportBackupDesc: 'Download all data as JSON file',
    importBackup: 'Import Backup',
    importBackupDesc: 'Restore data from backup file',
    backupExported: 'Backup exported successfully',
    backupError: 'Backup export failed',
    backupImportError: 'Failed to import backup file',
    backupRestored: 'Backup restored successfully',
    backupRestoreError: 'Failed to restore backup',
    restoreBackupConfirmTitle: 'Restore Backup?',
    restoreBackupWarning: 'This will replace all current data with the backup. This cannot be undone.',
    restoreBackupConfirmMsg: 'Are you sure you want to restore this backup?',
    restoreBackup: 'Restore',
    backupDate: 'Backup Date',
    version: 'Version',
    customersCount: 'Customers',
    templatesCount: 'Templates',
    maintenanceRecordsCount: 'Maintenance Records',
    customersTable: 'Customers Table',
    actions: 'Actions',
    maintenancePrice: 'Maintenance Price',
    paidAmount: 'Paid Amount',
    remainingAmount: 'Remaining Amount',
    noCustomers: 'No customers found',
    back: 'Back',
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
    notificationsTitle: 'الإشعارات',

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
    oneMonth: 'شهر واحد',
    threeMonths: '3 شهور',
    sixMonths: '6 شهور',
    oneYear: 'سنة واحدة',
    templateLabel: 'نموذج قائمة الفحص',
    linkedTemplate: 'النموذج المرتبط',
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

    // Form sections
    personalInfo: 'البيانات الشخصية',
    fullName: 'الاسم الكامل',
    namePlaceholder: 'مثال: أحمد محمد',
    phoneNumber: 'رقم الهاتف',
    serviceDetails: 'تفاصيل الخدمة',
    selectCategory: 'اختر قسم',
    customServiceName: 'اسم الخدمة المخصصة',
    customServicePlaceholder: 'مثال: سخان مياه',
    installationHelperText: 'تاريخ تركيب الجهاز',
    maintenanceInterval: 'فترة الصيانة',
    selectInterval: 'اختر الفترة',
    intervalHelperText: 'عدد مرات احتياج العميل للصيانة',
    maintenanceChecklist: 'نموذج قائمة فحص الصيانة',
    noTemplateOption: 'بدون نموذج (إكمال يدوي)',
    checklistHelperText: 'اربط نموذجاً لملء قائمة الفحص تلقائياً أثناء الزيارات',
    noTemplatesAvailable: 'لا توجد نماذج متاحة لهذا القسم. يمكنك إنشاء نموذج من قسم النماذج.',
    additionalNotes: 'ملاحظات إضافية',
    notesFormPlaceholder: 'مثال: فلتر 5 مراحل، العميل يفضل الزيارات الصباحية…',
    notesHelperText: 'ملاحظات اختيارية عن العميل أو الجهاز',
    saveCustomer: 'حفظ العميل',
    saveChanges: 'حفظ التعديلات',
    saveRecord: 'حفظ السجل',
    templateDefaultInterval: 'الفترة الافتراضية من القالب:',
    templateCategory: 'فئة القالب',
    templateName: 'اسم القالب',
    templateNamePlaceholder: 'مثال: فلتر 7 مراحل',
    stageIcon: 'أيقونة المرحلة',
    stageIconPlaceholder: 'مثال: filter_alt',
    stageColor: 'لون المرحلة',
    stageColorPlaceholder: 'مثال: أزرق',
    replacementInterval: 'فترة الاستبدال (بالأشهر)',
    defaultCost: 'التكلفة الافتراضية',
    defaultPrice: 'سعر البيع الافتراضي',
    estimatedTime: 'الوقت المقدر',
    editCustomerBtn: 'تعديل العميل',
    deleteCustomerBtn: 'حذف العميل',

    // Detail page
    customerNotFound: 'العميل غير موجود',
    customerNotFoundMsg: 'ربما تم حذف هذا العميل.',
    pageNotFound: 'الصفحة غير موجودة',
    pageNotFoundDesc: 'الصفحة التي تبحث عنها غير موجودة أو تم نقلها.',
    goToDashboard: 'الذهاب للرئيسية',
    backToCustomers: 'العودة للعملاء',
    maintenanceEvery: 'صيانة كل',
    months: 'شهر/أشهر',
    seeAll: 'عرض الكل',
    noCustomersYet: 'لا يوجد عملاء بعد',
    addFirstCustomer: 'أضف أول عميل باستخدام زر + بالأسفل.',
    next: 'التالي',

    // Customers page
    searchPlaceholder: 'بحث بالاسم أو رقم الهاتف…',
    noMatchingCustomers: 'لا يوجد عملاء مطابقين',
    tryAdjusting: 'جرّب تعديل البحث أو الفلاتر.',
    resetFilters: 'إعادة تعيين الفلاتر',
    customerCount: '{count} عميل',
    noCustomersFound: 'لم يتم العثور على عملاء',
    daysOverdue: 'متأخر {count} يوم',
    inDays: 'خلال {count} يوم',
    dueTodayLabel: 'مستحق اليوم!',
    nextService: 'الصيانة القادمة',
    details: 'التفاصيل',
    filterAndSort: 'تصفية وترتيب',
    filterByStatus: 'تصفية حسب الحالة',
    sortBy: 'ترتيب حسب',
    ascending: 'تصاعدي ↑',
    descending: 'تنازلي ↓',
    apply: 'تطبيق',
    allCustomers: 'كل العملاء',
    upcoming7Days: 'قادم (٧ أيام)',
    nameAz: 'الاسم (أ-ي)',
    dateAdded: 'تاريخ الإضافة',

    // History & Checklist
    tasksCompleted: '{checked} من {total} مهمة مكتملة',
    checklistTasks: 'مهام قائمة الفحص',
    serviceNotes: 'ملاحظات الخدمة',
    serviceNotesOptional: 'ملاحظات الخدمة (اختياري)',
    deleteRecord: 'حذف السجل',
    deleteRecordMsg: 'هل أنت متأكد من حذف سجل الصيانة هذا؟ سيتم حذفه نهائياً.',
    addChecklistItem: 'أضف بنداً للقائمة…',
    noChecklistItems: 'لا توجد بنود بعد. اكتب أعلاه لإضافة بند.',
    checkItem: 'تأشير كمكتمل',
    uncheckItem: 'إلغاء التأشير',
    itemEnabled: 'شمعة',
    itemDisabled: 'لا يوجد',
    maintenanceAmount: 'مبلغ/تكلفة الصيانة (اختياري)',
    amountPlaceholder: 'مثال: 150',
    totalRevenue: 'إجمالي الإيرادات',
    currency: 'ج.م',

    // Dashboard extras
    needService: 'تحتاج صيانة',
    thisWeek: 'هذا الأسبوع',
    needAttention: 'تحتاج انتباه',
    loadingDashboard: 'جاري تحميل لوحة التحكم…',
    loadingCustomers: 'جاري تحميل العملاء…',
    loadingTemplates: 'جاري تحميل النماذج…',

    // Notifications
    notificationsCaughtUp: "أنت على اطلاع دائم!",
    noNotifications: "لا يوجد عملاء بحاجة للصيانة حالياً.",

    // Settings
    settingsTitle: 'الإعدادات',
    themeDesign: 'المظهر والتصميم',
    darkMode: 'الوضع الداكن',
    language: 'اللغة',
    enableNotifications: 'تفعيل التذكير بالإشعارات',
    notificationsDesc: 'تنبيهي عندما تحتاج الفلاتر أو الأجهزة إلى صيانة',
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
    bothDays: 'قبل الموعد بيومين وفي نفس اليوم المستحق',
    toggleDarkModeDesc: 'تفعيل مظهر التطبيق الداكن',
    chooseLanguageDesc: 'اختر لغة واجهة التطبيق',
    dbClearedToast: 'تم مسح جميع سجلات قاعدة البيانات!',
    dbResetToast: 'تم إعادة تعيين قاعدة البيانات وإدخال عينات البيانات!',
    
    // Backup & Restore
    backupRestore: 'النسخ الاحتياطي والاستعادة',
    exportBackup: 'تصدير نسخة احتياطية',
    exportBackupDesc: 'تحميل جميع البيانات كملف JSON',
    importBackup: 'استيراد نسخة احتياطية',
    importBackupDesc: 'استعادة البيانات من ملف النسخة الاحتياطية',
    backupExported: 'تم تصدير النسخة الاحتياطية بنجاح',
    backupError: 'فشل تصدير النسخة الاحتياطية',
    backupImportError: 'فشل استيراد ملف النسخة الاحتياطية',
    backupRestored: 'تم استعادة النسخة الاحتياطية بنجاح',
    backupRestoreError: 'فشل استعادة النسخة الاحتياطية',
    restoreBackupConfirmTitle: 'استعادة النسخة الاحتياطية؟',
    restoreBackupWarning: 'سيتم استبدال جميع البيانات الحالية بالنسخة الاحتياطية. لا يمكن التراجع عن هذا الإجراء.',
    restoreBackupConfirmMsg: 'هل أنت متأكد من استعادة هذه النسخة الاحتياطية؟',
    restoreBackup: 'استعادة',
    backupDate: 'تاريخ النسخة الاحتياطية',
    version: 'الإصدار',
    customersCount: 'العملاء',
    templatesCount: 'النماذج',
    maintenanceRecordsCount: 'سجلات الصيانة',
    customersTable: 'جدول العملاء',
    actions: 'الإجراءات',
    maintenancePrice: 'سعر الصيانة',
    paidAmount: 'المبلغ المدفوع',
    remainingAmount: 'المبلغ المتبقي',
    noCustomers: 'لم يتم العثور على عملاء',
    back: 'رجوع',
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
