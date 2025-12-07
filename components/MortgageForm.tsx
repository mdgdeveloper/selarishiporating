"use client";
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'

import { useState } from 'react'

import { Button } from "./ui/button"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'

import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import Result from './Result';
import Recommended from './Recommended';
import { ResultData } from '@/types/data';
import { calculateResults } from '@/lib/calculator';

// Utility functions for Spanish monetary formatting
const formatSpanishCurrency = (value: number): string => {
  return new Intl.NumberFormat('es-ES', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
};

const parseSpanishCurrency = (value: string): number => {
  // Remove all non-numeric characters except digits
  const cleaned = value.replace(/[^\d]/g, '');
  const parsed = parseInt(cleaned, 10);
  return isNaN(parsed) ? 0 : parsed;
};


const formSchema = z.object({
  anualIncome: z.number().min(0, {
    message: 'Valor incorrecto o insuficiente',
  }),
  monthlyDebt: z.number().min(0, {
    message: 'Valor incorrecto o insuficiente',
  }),
  currentSavings: z.number().min(0, {
    message: 'Valor incorrecto o insuficiente',
  }),
  status: z.enum(['soltero', 'casado', 'divorciado', 'viudo'], {
    message: 'Selecciona una opción',
  }),
  dependants: z.number().min(0, {
    message: 'Valor incorrecto o insuficiente',
  }),
})

const MortgageForm = () => {
  const [calculation, setCalculation] = useState<ResultData | null>(null);
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      anualIncome: 0,
      monthlyDebt: 0,
      currentSavings: 0,
      status: 'soltero',
      dependants: 0,
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    // Convert values to InputData format
    const inputData = {
      annualIncome: values.anualIncome,
      monthlyExpenses: values.monthlyDebt,
      currentSavings: values.currentSavings,
      maritalStatsus: values.status === 'casado' ? "married" as const : "single" as const,
      dependents: values.dependants,
    };
    const result = calculateResults(inputData);
    setCalculation(result);
  }

  return (
    <div className="w-full">
      <div className="w-full flex flex-col lg:flex-row gap-6 lg:gap-12 mb-5">
        <div className="w-full lg:w-5/12">
          <div className="border-3 border-gray-800 p-3 md:p-5">
            <div className="uppercase text-xl md:text-2xl tracking-wide mb-2 font-semibold">Paso 1: Define tu perfil</div>
            <div className="text-sm md:text-base">Introduce tus detalles financieros para recibier un análisis detallado de tus opciones</div>
          </div>
          <div className="border-b-3 border-r-3 border-l-3 border-gray-800 py-3 md:py-5 px-4 md:px-10">
            <Form {...form} >
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 pt-8">
                <FormField
                  control={form.control}
                  name="anualIncome"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="uppercase text-lg md:text-xl font-semibold">Ingresos Netos Anuales (EUROS)</FormLabel>
                      <FormControl>
                        <div className="relative">
                          <Input
                            type="text"
                            placeholder="0"
                            value={field.value ? formatSpanishCurrency(field.value) : ''}
                            onChange={(e) => {
                              const numericValue = parseSpanishCurrency(e.target.value);
                              field.onChange(numericValue);
                            }}
                            className="rounded-none px-3 py-6 text-lg font-(--font-public-sans) pr-16"
                          />
                          <div className="absolute inset-y-0 right-0 flex items-center bg-gray-200 px-3 border-t-2 border-r-2 border-b-2 border-gray-800">
                            <span className="text-gray-600 font-medium">EUR</span>
                          </div>
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="monthlyDebt"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="uppercase text-lg md:text-xl font-semibold">Pagos en Deuda Mensuales (EUROS)</FormLabel>
                      <FormControl>
                        <div className="relative">
                          <Input
                            type="text"
                            placeholder="0"
                            value={field.value ? formatSpanishCurrency(field.value) : ''}
                            onChange={(e) => {
                              const numericValue = parseSpanishCurrency(e.target.value);
                              field.onChange(numericValue);
                            }}
                            className="rounded-none px-3 py-6 text-lg font-(--font-public-sans) pr-16"
                          />
                          <div className="absolute inset-y-0 right-0 flex items-center bg-gray-200 px-3 border-t-2 border-r-2 border-b-2 border-gray-800">
                            <span className="text-gray-600 font-medium">EUR</span>
                          </div>
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="currentSavings"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="uppercase text-lg md:text-xl font-semibold">Ahorros actuales (EUROS)</FormLabel>
                      <FormControl>
                        <div className="relative">
                          <Input
                            type="text"
                            placeholder="0"
                            value={field.value ? formatSpanishCurrency(field.value) : ''}
                            onChange={(e) => {
                              const numericValue = parseSpanishCurrency(e.target.value);
                              field.onChange(numericValue);
                            }}
                            className="rounded-none px-3 py-6 text-lg font-(--font-public-sans) pr-16"
                          />
                          <div className="absolute inset-y-0 right-0 flex items-center bg-gray-200 px-3 border-t-2 border-r-2 border-b-2 border-gray-800">
                            <span className="text-gray-600 font-medium">EUR</span>
                          </div>
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className="flex flex-col md:flex-row gap-4 w-full">
                  <FormField

                    control={form.control}
                    name="status"
                    render={({ field }) => (
                      <FormItem className="flex-1">
                        <FormLabel className="uppercase text-lg md:text-xl font-semibold">Estado civil</FormLabel>
                        <FormControl>
                          <Select onValueChange={field.onChange} >
                            <SelectTrigger className=" rounded-none bg-white">
                              <SelectValue placeholder="Elige una opción" />
                            </SelectTrigger>
                            <SelectContent className="bg-white">
                              <SelectItem value="soltero">Soltero</SelectItem>
                              <SelectGroup>
                                <SelectItem value="casado">Casado</SelectItem>
                                <SelectItem value="divorciado">Divorciado</SelectItem>
                              </SelectGroup>
                            </SelectContent>
                          </Select>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />                   <FormField
                    control={form.control}
                    name="dependants"
                    render={({ field }) => (
                      <FormItem className="flex-1">
                        <FormLabel className="uppercase text-lg md:text-xl font-semibold">Hijos</FormLabel>
                        <FormControl>
                          <Select onValueChange={(value) => field.onChange(Number(value))} value={String(field.value)}
                          >
                            <SelectTrigger className="
                           rounded-none bg-white">
                              <SelectValue placeholder="Select a fruit" />
                            </SelectTrigger>
                            <SelectContent className="bg-white">
                              <SelectItem value="0">0</SelectItem>
                              <SelectGroup>
                                <SelectItem value="1">1</SelectItem>
                                <SelectItem value="2">2</SelectItem>
                                <SelectItem value="3">3 o m&aacute;s</SelectItem>
                              </SelectGroup>
                            </SelectContent>
                          </Select>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <div className="flex flex-col mb-5">
                  <Button type="submit" className="cursor-pointer rounded-none uppercase text-lg md:text-xl py-6 md:py-7 font-semibold">Calcular mis opciones</Button>
                </div>
              </form>
            </Form>


          </div></div>
        <div className="w-full lg:w-7/12">
          {calculation ? (
            <>
              <Result calculation={calculation} currentSavings={form.getValues("currentSavings")} /> 
              <Recommended maxPrice={calculation.maxAffordablePropertyPrice} />
            </>
          ) : (
            <div className="bg-white border-3 border-gray-800 p-6 md:p-8">
              <div className="text-center">
                <div className="text-6xl mb-6">📊</div>
                <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-3 uppercase">
                  Tus resultados aparecerán aquí
                </h3>
                <p className="text-gray-600 mb-6 text-sm md:text-base">
                  Completa el formulario de la izquierda para obtener un análisis detallado 
                  de tu capacidad hipotecaria y ver propiedades recomendadas según tu perfil.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-500">
                  <div className="flex items-center gap-2">
                    <span className="text-teal-600">✓</span>
                    <span>Máximo valor de hipoteca</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-teal-600">✓</span>
                    <span>Ahorros necesarios</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-teal-600">✓</span>
                    <span>Cuota mensual estimada</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-teal-600">✓</span>
                    <span>Propiedades recomendadas</span>
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>
      </div >
    </div >
  )
}
export default MortgageForm