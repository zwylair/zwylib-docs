import { Analytics } from '@vercel/analytics/next'
import { Footer, LastUpdated, Layout, Navbar } from 'nextra-theme-docs'
import { Head } from 'nextra/components'
import { getPageMap } from 'nextra/page-map'
import 'nextra-theme-docs/style.css'
 
export const metadata = {}

const dictionaries = {
  en: {
    editLink: 'Edit this page',
    feedback: 'Question? Give us feedback',
    lastUpdated: 'Last updated on',
    toc: { title: 'On This Page', backToTop: 'Scroll to top' },
    themeSwitch: { dark: 'Dark', light: 'Light', system: 'System' }
  },
  ru: {
    editLink: 'Редактировать страницу',
    feedback: 'Есть вопрос? Напишите нам',
    lastUpdated: 'Обновлено',
    toc: { title: 'На этой странице', backToTop: 'Наверх' },
    themeSwitch: { dark: 'Тёмная', light: 'Светлая', system: 'Системная' }
  }
}

const navbar = (
  <Navbar
    logo={<b>ZwyLib</b>}
  />
)
const footer = <Footer>MIT {new Date().getFullYear()} © Zwylair</Footer>
 
export default async function RootLayout({ children, params }) {
  const { lang } = await params
  const t = dictionaries[lang] ?? dictionaries.en
  return (
    <html
      lang={lang}
      dir="ltr"
      suppressHydrationWarning
    >
      <Head />
      <body>
        <Layout
          navbar={navbar}
          pageMap={await getPageMap(`/${lang}`)}
          docsRepositoryBase="https://github.com/shuding/nextra/tree/main/docs"
          footer={footer}
          i18n={[
            { locale: 'en', name: 'English' },
            { locale: 'ru', name: 'Русский' }
          ]}
          editLink={t.editLink}
          feedback={{ content: t.feedback }}
          lastUpdated={<LastUpdated locale={lang}>{t.lastUpdated}</LastUpdated>}
          toc={t.toc}
          themeSwitch={t.themeSwitch}
        >
          {children}
        </Layout>
        <Analytics />
      </body>
    </html>
  )
}
