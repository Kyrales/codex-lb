"""Add optional, informational subscription metadata to accounts."""

import sqlalchemy as sa
from alembic import op

revision = "20261126_000000_add_account_subscription_info"
down_revision = "20260918_000000_merge_scim_and_overflow_heads"
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.add_column("accounts", sa.Column("subscription_expires_on", sa.Date(), nullable=True))
    op.add_column("accounts", sa.Column("seller_url", sa.Text(), nullable=True))


def downgrade() -> None:
    op.drop_column("accounts", "seller_url")
    op.drop_column("accounts", "subscription_expires_on")
