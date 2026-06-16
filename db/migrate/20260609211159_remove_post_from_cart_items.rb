class RemovePostFromCartItems < ActiveRecord::Migration[8.1]
  def change
    remove_reference :cart_items, :post, null: false, foreign_key: true
  end
end
