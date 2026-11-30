class SessionsController < ApplicationController

  def new
  end

  # Listing 8.15 (log in), with flash.now from Listing 8.11
  def create
    user = User.find_by(email: params[:session][:email].downcase)
    if user && user.authenticate(params[:session][:password])
      reset_session
      log_in user
      redirect_to user
    else
      flash.now[:danger] = 'Invalid email/password combination'
      render 'new', status: :unprocessable_entity
    end
  end

  # Listing 8.45 (log out)
  def destroy
    log_out
    redirect_to root_url, status: :see_other
  end
end
