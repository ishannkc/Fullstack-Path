
-- Policy for reps to only add their own deals
CREATE policy 'reps can add their own deals'
ON public.sales_deals
FOR insert
TO authenticated
WITH CHECK(
    -- id on JWT = id of inserted row
    auth.uid() = user_id
    --does row exist in user_profiles with id from JWT & rep account
    AND EXISTS(
        SELECT 1 FROM user_profiles
        WHERE user_profiles.id = auth.uid()
        AND user_profiles.account_type = 'rep'
    )
);


-- Admins to add anyone's deals