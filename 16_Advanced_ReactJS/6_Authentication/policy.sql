
-- Policy for reps to only add their own deals
CREATE policy "reps can add their own deals"
ON public.sales_deals
FOR insert
TO authenticated
WITH CHECK(
    -- id on JWT = id of inserted row(ownership check), auth.uid() -> extracted from jwt payload which is the current user's id stores in the db
    auth.uid() = user_id --this makes sure the sales rep can only peform insert on his data only
    --does row exist in user_profiles with id from JWT & rep account(role check)
    AND EXISTS(
        SELECT 1 FROM user_profiles
        WHERE user_profiles.id = auth.uid()
        AND user_profiles.account_type = 'rep'
    )
);


-- Admins to add anyone's deals


CREATE policy "admins to add anyone's deals"
ON public.sales_deals
FOR insert
TO authenticated
WITH CHECK (


    -- role check
    EXISTS(
        SELECT 1 FROM user_profiles
        WHERE auth.uid() = user_profiles.id
        AND user_profiles.account_type = 'admin'
    )
);