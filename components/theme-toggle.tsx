'use client'

import * as React from 'react'
import { useTheme } from 'next-themes'

import { Button } from '@/components/ui/button'
import { IconMoon, IconSun } from '@/components/ui/icons'

export function ThemeToggle() {
  const { setTheme, theme } = useTheme()
  const [_, startTransition] = React.useTransition()

  return (
    <Button
      size="icon"
      variant="outline"
      onClick={() => {
        startTransition(() => {
          setTheme(theme === 'light' ? 'dark' : 'light')
        })
      }}
      className="border-2 border-white/90 hover:border-white dark:border-white/90 dark:hover:border-white"
    >
      {!theme ? null : theme === 'dark' ? (
        <IconMoon className="size-4 transition-all" />
      ) : (
        <IconSun className="size-4 transition-all" />
      )}
      <span className="sr-only">Toggle theme</span>
    </Button>
  )
}
