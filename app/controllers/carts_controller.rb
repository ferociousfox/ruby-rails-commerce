class CartsController < ApplicationController
  skip_before_action :verify_authenticity_token # Bypass CSRF for our React frontend
  before_action :set_cart

  # GET /cart
   def show
    render json: @cart, include: {
      cart_items: {
        include: :product
      }
    }
  end

  # POST /cart/add_item
    # POST /cart/add_item
  def add_item
    product_id = params.dig(:cart_item, :product_id)
    quantity   = params.dig(:cart_item, :quantity) || 1

    @cart_item = @cart.cart_items.find_or_initialize_by(product_id: product_id)
    
    if @cart_item.new_record?
      @cart_item.quantity = quantity.to_i
    else
      @cart_item.quantity += quantity.to_i
    end

    if @cart_item.save
      # FIX: Ensure the successful POST action returns the exact same nested data as show
      render json: @cart, include: {
        cart_items: {
          include: :product
        }
      }, status: :ok
    else
      render json: { errors: @cart_item.errors.full_messages }, status: :unprocessable_entity
    end
  end
  
  private

  def set_cart
    # For a simple local setup, we fetch or create the very first cart.
    # In production, you would use session[:cart_id] or current_user.cart
    @cart = Cart.first_or_create
  end
end