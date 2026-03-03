import * as React from "react"
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react"
import { DayPicker, type DayButton, type Dropdown as DropdownType } from "react-day-picker"

import { cn } from "@/lib/utils"
import { Button, buttonVariants } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  captionLayout = "label",
  buttonVariant: bVariant = "ghost",
  formatters,
  components,
  ...props
}: React.ComponentProps<typeof DayPicker> & {
  buttonVariant?: React.ComponentProps<typeof Button>["variant"]
}) {
  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn(
        "bg-background group/calendar p-3 [--cell-size:2rem] [--cell-radius:0.375rem]",
        className
      )}
      captionLayout={captionLayout}
      formatters={{
        formatMonthDropdown: (date) =>
          date.toLocaleString("default", { month: "short" }),
        ...formatters,
      }}
      classNames={{
        root: "w-fit",
        months: "relative flex flex-col gap-4",
        month: "flex w-full flex-col gap-4",
        nav: "absolute inset-x-0 top-0 flex h-(--cell-size) w-full items-center justify-between pointer-events-none",
        button_previous: cn(
          buttonVariants({ variant: bVariant }),
          "size-(--cell-size) p-0 aria-disabled:opacity-50 pointer-events-auto"
        ),
        button_next: cn(
          buttonVariants({ variant: bVariant }),
          "size-(--cell-size) p-0 aria-disabled:opacity-50 pointer-events-auto"
        ),
        month_caption: "flex h-(--cell-size) w-full items-center justify-center px-(--cell-size)",
        dropdowns: "flex h-(--cell-size) w-full items-center justify-center gap-1.5 text-sm font-medium",
        dropdown: "flex items-center",
        dropdown_root: "",
        caption_label: "inline-flex items-center gap-1 select-none text-sm font-medium",
        table: "w-full border-collapse",
        weekdays: "flex",
        weekday: "text-muted-foreground flex size-(--cell-size) items-center justify-center rounded-md text-[0.8rem] font-normal select-none",
        week: "mt-2 flex w-full",
        week_number_header: "flex size-(--cell-size) items-center justify-center",
        week_number: "text-muted-foreground flex size-(--cell-size) items-center justify-center text-[0.8rem]",
        day: "group/day relative flex size-(--cell-size) flex-1 items-center justify-center p-0 text-sm",
        range_start: "bg-accent rounded-s-(--cell-radius)",
        range_middle: "bg-accent rounded-none",
        range_end: "bg-accent rounded-e-(--cell-radius)",
        today: "bg-accent text-accent-foreground rounded-(--cell-radius)",
        outside: "text-muted-foreground opacity-50",
        disabled: "text-muted-foreground opacity-50",
        hidden: "invisible",
        ...classNames,
      }}
      components={{
        Chevron: ({ orientation }) => {
          if (orientation === "left")
            return <ChevronLeftIcon className="size-4" />
          return <ChevronRightIcon className="size-4" />
        },
        Dropdown: CalendarDropdown,
        DayButton: CalendarDayButton,
        ...components,
      }}
      {...props}
    />
  )
}

function CalendarDropdown({
  options,
  value,
  onChange,
  disabled,
}: React.ComponentProps<typeof DropdownType>) {
  return (
    <Select
      value={String(value ?? "")}
      onValueChange={(val) =>
        onChange?.({
          target: { value: val },
        } as React.ChangeEvent<HTMLSelectElement>)
      }
      disabled={disabled}
    >
      <SelectTrigger className="h-8 min-w-[5.5rem] border-input px-2 text-sm">
        <SelectValue />
      </SelectTrigger>
      <SelectContent className="max-h-60">
        {options?.map((opt) => (
          <SelectItem key={opt.value} value={String(opt.value)} disabled={opt.disabled}>
            {opt.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

function CalendarDayButton({
  className,
  day,
  modifiers,
  ...props
}: React.ComponentProps<typeof DayButton>) {
  return (
    <Button
      variant="ghost"
      data-day={day.date.toLocaleDateString()}
      data-selected-single={
        modifiers.selected &&
        !modifiers.range_start &&
        !modifiers.range_end &&
        !modifiers.range_middle
      }
      data-range-start={modifiers.range_start}
      data-range-end={modifiers.range_end}
      data-range-middle={modifiers.range_middle}
      className={cn(
        "size-(--cell-size) rounded-(--cell-radius) p-0",
        "hover:bg-accent hover:text-accent-foreground",
        "data-[selected-single=true]:bg-primary data-[selected-single=true]:text-primary-foreground",
        "data-[range-start=true]:bg-primary data-[range-start=true]:text-primary-foreground data-[range-start=true]:rounded-e-none",
        "data-[range-end=true]:bg-primary data-[range-end=true]:text-primary-foreground data-[range-end=true]:rounded-s-none",
        "data-[range-middle=true]:rounded-none",
        className
      )}
      {...props}
    />
  )
}

export { Calendar }
