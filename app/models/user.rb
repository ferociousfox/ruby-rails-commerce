class User < ApplicationRecord
  has_many :carts, dependent: :destroy
end