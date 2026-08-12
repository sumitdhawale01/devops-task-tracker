module "eks" {
  source  = "terraform-aws-modules/eks/aws"
  version = "~> 20.0"

  cluster_name    = var.cluster_name
  cluster_version = "1.30"

  vpc_id     = module.vpc.vpc_id
  subnet_ids = module.vpc.private_subnets # nodes live in private subnets, not internet-facing

  # Needed so pods can later assume least-privilege IAM roles directly (Phase 5)
  enable_irsa = true

  # Public endpoint on for convenience while learning; in production this would be
  # false or restricted to a VPN/bastion CIDR only.
  cluster_endpoint_public_access = true

  eks_managed_node_groups = {
    default = {
      instance_types = [var.node_instance_type]
      min_size       = var.node_min_size
      max_size       = var.node_max_size
      desired_size   = var.node_desired_size
    }
  }

  # Give the IAM identity running Terraform admin access to the cluster via access entries
  enable_cluster_creator_admin_permissions = true
}
