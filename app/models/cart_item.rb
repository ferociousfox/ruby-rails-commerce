class CartItem < ApplicationRecord
  belongs_to :cart
  belongs_to :product

   # Trigger broadcasts automatically after database commits
  after_commit :broadcast_cart_update

  private

  def broadcast_cart_update
    # FIX: Explicitly include the product profile inside the WebSocket data stream
    serialized_items = cart.cart_items.as_json(include: :product)

    ActionCable.server.broadcast(
      "cart_#{cart.id}", 
      { cart_items: serialized_items }
    )
  end
end
