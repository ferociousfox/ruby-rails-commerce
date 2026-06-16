# app/models/cart.rb
class Cart < ApplicationRecord
  belongs_to :user
  
  # 1. Connects the cart to its individual join rows
  has_many :cart_items, dependent: :destroy
  
  # 2. Connects the cart directly to the products via those join rows!
  has_many :products, through: :cart_items

  def total_price
    cart_items.sum { |item| item.product.price * item.quantity }
  end
end