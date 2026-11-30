class ApplicationController < ActionController::Base
  protect_from_forgery with: :exception
  include SessionsHelper                           # Listing 8.13
end
