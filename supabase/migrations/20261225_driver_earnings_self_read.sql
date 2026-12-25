-- Allow an approved, active driver to read only their own earnings rows.
-- Drivers receive SELECT visibility only; office administration retains management access.
DROP POLICY IF EXISTS "Driver reads own earnings" ON public.driver_earnings;

CREATE POLICY "Driver reads own earnings"
ON public.driver_earnings
FOR SELECT
TO authenticated
USING (
  EXISTS (
    SELECT 1
    FROM public.drivers AS d
    WHERE d.id = driver_earnings.driver_id
      AND d.user_id = auth.uid()
      AND d.is_active IS TRUE
      AND d.application_status = 'approved'
  )
);
