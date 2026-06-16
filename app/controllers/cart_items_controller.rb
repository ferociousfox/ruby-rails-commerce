class CartItemsController < ApplicationController
  skip_before_action :verify_authenticity_token # Bypass CSRF for React

  def update 
    @cart_item = CartItem.find(params[:id])

    if @cart_item.update(cart_item_params)
      render json: @cart_item, status: :ok
    else
      render json: { errors: @cart_item.errors.full_messages }, status: :unprocessable_entity
    end
  end
  def show
    render json: @cart.as_json(
      include: {
        cart_items: {
          include: :product # Ensure this nesting layer is exact
        }
      }
    )
  end
  def destroy
    @cart_item = CartItem.find_by(id: params[:id])

    @cart_item.destroy
    render json: { message: "Item completely removed from cart" }, status: :ok

  end
        
  private
    def cart_item_params
      params.require(:cart_item).permit(:quantity)
    end
end
