import { useForm } from 'react-hook-form'
import { standardSchemaResolver } from '@hookform/resolvers/standard-schema'
import type { StandardSchemaV1 } from '@standard-schema/spec'
import type { FieldValues, DefaultValues, UseFormReturn } from 'react-hook-form'

export function useFormWithSchema<T extends FieldValues>(
  schema: StandardSchemaV1<T>,
  defaultValues?: DefaultValues<T>,
): UseFormReturn<T> {
  return useForm<T>({
    resolver: standardSchemaResolver(schema),
    defaultValues,
  })
}
