Rails.application.routes.draw do
  resources :posts
  # Define your application routes per the DSL in https://guides.rubyonrails.org/routing.html
  resources :products, only: [:index]
  # Reveal health status on /up that returns 200 if the app boots with no exceptions, otherwise 500.
  # Can be used by load balancers and uptime monitors to verify that the app is live.
  get "up" => "rails/health#show", as: :rails_health_check

  # Creates a simple GET /cart endpoint that points to our controller show action
  get '/cart', to: 'carts#show'

  # Adds a DELETE /cart_items/:id endpoint to target specific rows
  resources :cart_items, only: [:update, :destroy]

  resource :cart, only: [:show] do
    post 'add_item', on: :member # POST /cart/add_item
  end
  
  # Your existing posts routes are down here...
  resources :posts

end
