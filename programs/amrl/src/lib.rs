use anchor_lang::prelude::*;

declare_id!("8qFLbvj2DRBGa1JMGmTzMDNWj4nDJHSbmwbSegq5vQE9");

#[program]
pub mod amrl {
    use super::*;

    pub fn initialize(ctx: Context<Initialize>) -> Result<()> {
        msg!("Greetings from: {:?}", ctx.program_id);
        Ok(())
    }
}

#[derive(Accounts)]
pub struct Initialize {}
