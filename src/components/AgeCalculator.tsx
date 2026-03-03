import { useState, useEffect } from 'react'
import { differenceInYears, differenceInMonths, differenceInDays, isAfter, format } from 'date-fns'
import { CalendarDays, RefreshCw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Calendar } from '@/components/ui/calendar'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Item, ItemContent, ItemMedia, ItemTitle, ItemDescription } from '@/components/ui/item'
import { Spinner } from '@/components/ui/spinner'
import LightRays from '@/components/ui/light-rays'
import { cn } from '@/lib/utils'

interface AgeResult {
  years: number
  months: number
  days: number
}

function calculateAge(dob: Date, today: Date): AgeResult {
  const years = differenceInYears(today, dob)
  const afterYears = new Date(dob)
  afterYears.setFullYear(afterYears.getFullYear() + years)

  const months = differenceInMonths(today, afterYears)
  const afterMonths = new Date(afterYears)
  afterMonths.setMonth(afterMonths.getMonth() + months)

  const days = differenceInDays(today, afterMonths)

  return { years, months, days }
}

export default function AgeCalculator() {
  const [dob, setDob] = useState<Date | undefined>(undefined)
  const [open, setOpen] = useState(false)
  const [result, setResult] = useState<AgeResult | null>(null)
  const [calculating, setCalculating] = useState(false)
  const [error, setError] = useState('')
  const [resetting, setResetting] = useState(false)

  const today = new Date()

  function handleCalculate() {
    setError('')
    setResult(null)

    if (!dob) {
      setError('Please select your date of birth.')
      return
    }

    if (isAfter(dob, today)) {
      setError('Date of birth cannot be in the future.')
      return
    }

    setCalculating(true)
  }

  useEffect(() => {
    if (!calculating || !dob) return
    const t = setTimeout(() => {
      setResult(calculateAge(dob, today))
      setCalculating(false)
    }, 800)
    return () => clearTimeout(t)
  }, [calculating])

  function handleReset() {
    setResetting(true)
    setTimeout(() => {
      setDob(undefined)
      setResult(null)
      setError('')
      setCalculating(false)
      setResetting(false)
    }, 420)
  }

  const units = result
    ? [
        { label: 'Years',  value: result.years,  desc: result.years  === 1 ? 'year'  : 'years'  },
        { label: 'Months', value: result.months, desc: result.months === 1 ? 'month' : 'months' },
        { label: 'Days',   value: result.days,   desc: result.days   === 1 ? 'day'   : 'days'   },
      ]
    : null

  return (
    <div className="relative min-h-screen bg-background">
      <div className="fixed inset-0 z-0">
        <LightRays
          raysOrigin="top-center"
          raysColor="#93c5fd"
          raysSpeed={0.5}
          lightSpread={1.4}
          rayLength={3}
          fadeDistance={1.2}
          saturation={0.6}
          followMouse
          mouseInfluence={0.1}
          pulsating
        />
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen gap-8 p-6">

      <div className="flex flex-col items-center gap-2 text-center animate-fade-up">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-primary/15">
          <CalendarDays className="w-6 h-6 text-primary" />
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Age Calculator</h1>
        <p className="text-muted-foreground text-sm">Pick your date of birth to find your exact age</p>
      </div>

      <div className="w-full max-w-3xl flex flex-col lg:flex-row lg:items-stretch gap-6">

        <Card className="flex-1 border-border/60 bg-white/75 backdrop-blur-md shadow-xl shadow-blue-100/60 animate-fade-up [animation-delay:60ms]">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Date of Birth</CardTitle>
            <CardDescription>Open the calendar and select the date you were born</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="space-y-1.5">
              <Label>Date of Birth</Label>
              <Popover open={open} onOpenChange={setOpen}>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      'w-full h-10 justify-start text-left font-normal',
                      !dob && 'text-muted-foreground'
                    )}
                  >
                    <CalendarDays className="mr-2 h-4 w-4 shrink-0" />
                    {dob ? format(dob, 'MMMM d, yyyy') : 'Pick a date'}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={dob}
                    onSelect={(date) => {
                      setDob(date)
                      setError('')
                      setResult(null)
                      setOpen(false)
                    }}
                    disabled={(date) => isAfter(date, today)}
                    captionLayout="dropdown"
                    fromYear={1900}
                    toYear={today.getFullYear()}
                    defaultMonth={dob ?? new Date(today.getFullYear() - 25, 0)}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
              {error && (
                <p className={cn('text-sm text-destructive font-medium', resetting && 'animate-fade-down')}>
                  {error}
                </p>
              )}
            </div>

            <div className="flex gap-2">
              <Button className="flex-1 h-10" onClick={handleCalculate} disabled={calculating}>
                {calculating ? (
                  <>
                    <Spinner className="mr-2" />
                    Calculating...
                  </>
                ) : (
                  'Calculate Age'
                )}
              </Button>
              {(result || error || dob) && !calculating && (
                <Button variant="outline" size="icon" className="h-10 w-10 shrink-0" onClick={handleReset} title="Reset">
                  <RefreshCw className="w-4 h-4" />
                </Button>
              )}
            </div>
          </CardContent>
        </Card>

        <Card className="flex-1 border-border/60 bg-white/75 backdrop-blur-md shadow-xl shadow-blue-100/60 animate-fade-up [animation-delay:120ms]">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Your Age</CardTitle>
            <CardDescription>
              {result && dob
                ? <>Born <span className="text-foreground font-medium">{format(dob, 'MMMM d, yyyy')}</span></>
                : 'Results will appear here after you calculate'}
            </CardDescription>
          </CardHeader>
          <CardContent>

            {!calculating && !units && (
              <div className="flex flex-col items-center justify-center gap-3 text-center py-6 animate-fade-in">
                <div className="w-14 h-14 rounded-full bg-muted flex items-center justify-center">
                  <CalendarDays className="w-6 h-6 text-muted-foreground" />
                </div>
                <p className="text-sm text-muted-foreground">Your age will appear here<br />after you calculate</p>
              </div>
            )}

            {calculating && (
              <div className="space-y-2 [--radius:0.75rem]">
                {['Years', 'Months', 'Days'].map((label, i) => (
                  <Item key={label} variant="muted" style={{ animationDelay: `${i * 60}ms` }} className="animate-fade-up">
                    <ItemMedia>
                      <Spinner className="size-5 text-muted-foreground" />
                    </ItemMedia>
                    <ItemContent>
                      <ItemTitle className="text-muted-foreground">Calculating {label.toLowerCase()}…</ItemTitle>
                    </ItemContent>
                  </Item>
                ))}
              </div>
            )}

            {!calculating && units && (
              <div className="space-y-2 [--radius:0.75rem]">
                {units.map(({ label, value, desc }, i) => (
                  <Item
                    key={label}
                    variant="muted"
                    style={{ animationDelay: resetting ? `${(units.length - 1 - i) * 60}ms` : `${i * 80}ms` }}
                    className={resetting ? 'animate-fade-down' : 'animate-fade-up'}
                  >
                    <ItemMedia>
                      <span className="tabular-nums text-xl font-bold text-primary leading-none w-10 text-center">{value}</span>
                    </ItemMedia>
                    <ItemContent>
                      <ItemTitle>{label}</ItemTitle>
                      <ItemDescription>{value} {desc} old</ItemDescription>
                    </ItemContent>
                  </Item>
                ))}
                <p className="text-xs text-muted-foreground pt-2 px-1">
                  As of <span className="text-foreground font-medium">{format(today, 'MMMM d, yyyy')}</span>
                </p>
              </div>
            )}

          </CardContent>
        </Card>

      </div>
      </div>
    </div>
  )
}