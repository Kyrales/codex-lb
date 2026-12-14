"""Merge the released fork subscription revision with the upstream head."""

revision = "20261214_000000_merge_fork_subscription_head"
down_revision = (
    "20261126_000000_add_account_subscription_info",
    "20260909_070000_expand_telemetry_v2",
)
branch_labels = None
depends_on = None


def upgrade() -> None:
    pass


def downgrade() -> None:
    pass
