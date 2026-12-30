"""One extra test using the two example files from the CLI project."""

from pathlib import Path
import unittest

from main import calculate

folder = Path(__file__).parent


class SampleTest(unittest.TestCase):
    def test_example_files(self):
        a, op, b = (folder / "sample_input.txt").read_text().splitlines()
        expected = (folder / "expected_output.txt").read_text().strip()

        answer = calculate(float(a), op, float(b))
        self.assertEqual(f"Result: {answer:g}", expected)
