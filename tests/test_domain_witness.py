import unittest
from domain_witness import replay


class TypedDomainTests(unittest.TestCase):
    def test_all_independent_domain_functions_have_typed_witnesses(self):
        completed = replay()
        self.assertEqual(len(completed), 69)
